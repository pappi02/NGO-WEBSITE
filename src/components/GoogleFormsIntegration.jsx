// src/components/Admin/GoogleFormsIntegration.jsx
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { 
  fetchFormResponses, 
  exportToCSV, 
  markSubmissionAsContacted,
  addSubmissionNote 
} from '../utils/googleFormsApi.js';
import { sendEmail } from '../utils/emailService.js';
import { getDefaultMessage, getEmailSubject } from '../utils/emailTemplates.js';

const GoogleFormsIntegration = () => {
  const [loading, setLoading] = useState(false);
  const [responses, setResponses] = useState({
    volunteer: [],
    partner: [],
    spread: []
  });
  const [perFormStats, setPerFormStats] = useState({
    volunteer: { count: 0, newToday: 0 },
    partner: { count: 0, newToday: 0 },
    spread: { count: 0, newToday: 0 }
  });
  const [selectedSubmissions, setSelectedSubmissions] = useState(new Set());
  const [formSettings, setFormSettings] = useState({
    volunteer: { enabled: true, autoResponse: true, notifyAdmin: true },
    partner: { enabled: true, autoResponse: true, notifyAdmin: true },
    spread: { enabled: true, autoResponse: true, notifyAdmin: true }
  });
  const [selectedForm, setSelectedForm] = useState('volunteer');
  const [stats, setStats] = useState({ total: 0, contacted: 0, pending: 0, newToday: 0 });
  const [activeTab, setActiveTab] = useState('submissions');

  // Form configuration
  const FORMS_CONFIG = {
    volunteer: {
      name: 'Volunteer Applications',
      icon: 'i-fa6-solid-hands-helping',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      fields: ['Timestamp', 'Full Name', 'Email', 'Phone', 'Skills', 'Status', 'Notes']
    },
    partner: {
      name: 'Partnership Requests',
      icon: 'i-fa6-solid-handshake',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      fields: ['Timestamp', 'Organization', 'Contact Person', 'Email', 'Proposal', 'Status', 'Notes']
    },
    spread: {
      name: 'Spread The Word',
      icon: 'i-fa6-solid-bullhorn',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      fields: ['Timestamp', 'Name', 'Email', 'Platforms', 'Status', 'Notes']
    }
  };

  const FORM_TYPES = Object.keys(FORMS_CONFIG);

  const computeStats = (dataByForm) => {
    const today = new Date().toISOString().split('T')[0];
    const perForm = {};
    const totals = {
      total: 0,
      contacted: 0,
      pending: 0,
      newToday: 0
    };

    FORM_TYPES.forEach((type) => {
      const data = dataByForm[type] || [];
      const contacted = data.filter(row => row[5] === 'Contacted').length;
      const notContacted = data.filter(row => !row[5] || row[5] === 'Not Contacted').length;
      const newToday = data.filter(row => {
        const parsed = new Date(row[0]);
        if (Number.isNaN(parsed)) return false;
        return parsed.toISOString().split('T')[0] === today;
      }).length;

      perForm[type] = { count: data.length, newToday };
      totals.total += data.length;
      totals.contacted += contacted;
      totals.pending += notContacted;
      totals.newToday += newToday;
    });

    return { stats: totals, perForm };
  };

  const applyStats = (dataByForm) => {
    const { stats: aggregatedStats, perForm } = computeStats(dataByForm);
    setStats(aggregatedStats);
    setPerFormStats(perForm);
  };

  // Update a submission status inline and keep stats in sync
  const handleStatusChange = async (rowIndex, newStatus) => {
    const prevStatus = responses[selectedForm][rowIndex][5] || 'Not Contacted';

    // optimistic update
    const updatedFormResponses = responses[selectedForm].map((row, idx) =>
      idx === rowIndex ? [...row.slice(0, 5), newStatus, ...row.slice(6)] : row
    );
    const nextResponses = { ...responses, [selectedForm]: updatedFormResponses };
    setResponses(nextResponses);
    applyStats(nextResponses);

    try {
      if (newStatus === 'Contacted') {
        await markSubmissionAsContacted(selectedForm, rowIndex);
      }
      await Swal.fire({
        icon: 'success',
        title: 'Status Updated',
        text: `Submission marked as ${newStatus}`,
        timer: 1200,
        showConfirmButton: false
      });
    } catch (error) {
      // revert on failure
      const reverted = responses[selectedForm].map((row, idx) =>
        idx === rowIndex ? [...row.slice(0, 5), prevStatus, ...row.slice(6)] : row
      );
      const restored = { ...responses, [selectedForm]: reverted };
      setResponses(restored);
      applyStats(restored);

      Swal.fire({
        icon: 'error',
        title: 'Failed to update status',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    }
  };

  // Load all form responses
  const loadAllResponses = async () => {
    setLoading(true);
    try {
      const entries = await Promise.all(
        FORM_TYPES.map(async (formType) => {
          const data = await fetchFormResponses(formType);
          return [formType, data];
        })
      );

      const nextResponses = Object.fromEntries(entries);
      setResponses(nextResponses);
      applyStats(nextResponses);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Failed to load responses',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    } finally {
      setLoading(false);
    }
  };

  // Mark as contacted
  const handleMarkContacted = async (rowIndex) => {
    try {
      await markSubmissionAsContacted(selectedForm, rowIndex);

      // Update local state
      const updatedResponses = [...responses[selectedForm]];
      updatedResponses[rowIndex][5] = 'Contacted';
      updatedResponses[rowIndex][6] = new Date().toISOString();

      const nextResponses = { 
        ...responses, 
        [selectedForm]: updatedResponses 
      };
      setResponses(nextResponses);
      applyStats(nextResponses);

      Swal.fire({
        icon: 'success',
        title: 'Marked as Contacted',
        text: 'Submission status updated successfully',
        timer: 1500,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Failed to update',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    }
  };

  // Add note to submission
  const handleAddNote = async (rowIndex) => {
    const { value: note } = await Swal.fire({
      title: 'Add Note',
      input: 'textarea',
      inputLabel: 'Enter note for this submission',
      inputPlaceholder: 'Type your note here...',
      showCancelButton: true,
      confirmButtonColor: '#2563eb',
      inputValidator: (value) => {
        if (!value) return 'Please enter a note';
      }
    });

    if (note) {
      try {
        await addSubmissionNote(selectedForm, rowIndex, note);

        // Update local state
        const updatedResponses = [...responses[selectedForm]];
        updatedResponses[rowIndex][6] = note;

        const nextResponses = { 
          ...responses, 
          [selectedForm]: updatedResponses 
        };
        setResponses(nextResponses);
        applyStats(nextResponses);

        Swal.fire({
          icon: 'success',
          title: 'Note Added',
          text: 'Note saved successfully',
          timer: 1500,
          showConfirmButton: false
        });
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Failed to add note',
          text: error.message,
          confirmButtonColor: '#d33'
        });
      }
    }
  };

  // Send email response
  const handleSendEmail = async (email, name) => {
    const result = await Swal.fire({
      title: 'Send Email Response',
      html: `
        <div class="text-left">
          <p class="mb-4">Send email to: <strong>${email}</strong></p>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input id="emailSubject" class="w-full px-3 py-2 border rounded-lg" 
                   value="Thank you for contacting Mary Nyangweso Foundation">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea id="emailMessage" class="w-full px-3 py-2 border rounded-lg" rows="6">
Dear ${name},

Thank you for reaching out to the Mary Nyangweso Foundation. We appreciate your interest in supporting our mission.

We have received your ${FORMS_CONFIG[selectedForm].name.toLowerCase()} and will review it shortly. Our team will get back to you within 3-5 business days.

In the meantime, you can learn more about our work on our website.

Best regards,
Mary Nyangweso Foundation Team
            </textarea>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send Email',
      confirmButtonColor: '#2563eb',
      width: '600px',
      preConfirm: () => {
        const subject = document.getElementById('emailSubject').value;
        const message = document.getElementById('emailMessage').value;

        if (!subject || !message) {
          Swal.showValidationMessage('Please fill in both subject and message');
          return false;
        }

        return { subject, message };
      }
    });

    if (result.isConfirmed) {
      // Show loading
      Swal.fire({
        title: 'Sending Email...',
        text: 'Please wait while we send your email',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      try {
        // Send email using the email service
        const emailResult = await sendEmail({
          to_email: email,
          to_name: name,
          subject: result.value.subject,
          message: result.value.message,
          reply_to: 'marynyangwesofoundation@gmail.com'
        });

        if (emailResult.success) {
          await Swal.fire({
            icon: 'success',
            title: 'Email Sent!',
            text: emailResult.message,
            confirmButtonColor: '#16a34a'
          });
        } else {
          await Swal.fire({
            icon: 'info',
            title: 'Email Client Opened',
            text: emailResult.message,
            confirmButtonColor: '#2563eb'
          });
        }
      } catch (error) {
        await Swal.fire({
          icon: 'error',
          title: 'Failed to Send',
          text: `Error: ${error.message}. Please try again or use your email client directly.`,
          confirmButtonColor: '#d33'
        });
      }
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    exportToCSV(responses[selectedForm], `${selectedForm}_submissions_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // Initialize
  useEffect(() => {
    loadAllResponses();
  }, []);

  // Render Analytics Dashboard
  const renderAnalytics = () => {
    const formData = responses[selectedForm] || [];
    const contacted = formData.filter(row => row[5] === 'Contacted').length;
    const notContacted = formData.length - contacted;
    const contactRate = formData.length > 0 ? Math.round((contacted / formData.length) * 100) : 0;

    // Calculate submission trends
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    const weekSubmissions = formData.filter(row => new Date(row[0]) >= lastWeek).length;

    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);
    const monthSubmissions = formData.filter(row => new Date(row[0]) >= last30Days).length;

    // Get daily trend data
    const dailyData = {};
    formData.forEach(row => {
      const date = new Date(row[0]).toISOString().split('T')[0];
      dailyData[date] = (dailyData[date] || 0) + 1;
    });
    const sortedDates = Object.keys(dailyData).sort().slice(-7);

    return (
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          {FORMS_CONFIG[selectedForm].name} Analytics
        </h3>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">Total Submissions</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{formData.length}</p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2 font-semibold flex items-center gap-1">
              <i className="i-fa6-solid-arrow-trend-up text-[10px]"></i>
              +{perFormStats[selectedForm]?.newToday || 0} today
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">Contact Rate</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{contactRate}%</p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-2 font-semibold flex items-center gap-1">
              <i className="i-fa6-solid-user-check text-[10px]"></i>
              {contacted} contacted
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">This Week</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{weekSubmissions}</p>
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-2 font-semibold flex items-center gap-1">
              <i className="i-fa6-solid-calendar-week text-[10px]"></i>
              Last 7 days
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">This Month</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{monthSubmissions}</p>
            <p className="text-xs text-orange-600 dark:text-orange-400 mt-2 font-semibold flex items-center gap-1">
              <i className="i-fa6-solid-calendar-days text-[10px]"></i>
              Last 30 days
            </p>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <i className="i-fa6-solid-chart-pie text-primary"></i>
              Status Distribution
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Contacted
                  </span>
                  <span className="font-bold text-gray-900 dark:text-white">{contacted}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-green-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                    style={{width: `${contactRate}%`}}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Not Contacted
                  </span>
                  <span className="font-bold text-gray-900 dark:text-white">{notContacted}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-red-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                    style={{width: `${100 - contactRate}%`}}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <i className="i-fa6-solid-chart-column text-primary"></i>
              Daily Trend (Last 7 Days)
            </h4>
            <div className="space-y-3">
              {sortedDates.map(date => (
                <div key={date}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {new Date(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">{dailyData[date]}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500 ease-out" 
                      style={{width: `${(dailyData[date] / Math.max(...Object.values(dailyData), 1)) * 100}%`}}
                    ></div>
                  </div>
                </div>
              ))}
              {sortedDates.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No data available for the last 7 days</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render Form Settings
  const renderFormSettings = () => {
    return (
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <i className="i-fa6-solid-gear text-primary"></i>
          Form Integration Settings
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {Object.entries(FORMS_CONFIG).map(([formKey, formConfig]) => (
            <div 
              key={formKey} 
              className={`rounded-xl p-6 shadow-sm border-2 transition-all duration-200 hover:shadow-md ${
                formSettings[formKey]?.enabled 
                  ? 'border-green-500 bg-green-50/50 dark:bg-green-900/10' 
                  : 'border-gray-200 bg-gray-50/50 dark:bg-gray-800/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${formConfig.bgColor}`}>
                  <i className={`${formConfig.icon} text-xl ${formConfig.color}`}></i>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{formConfig.name}</h4>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/60 dark:bg-gray-800/60">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <i className="i-fa6-solid-power-off text-xs text-gray-400"></i>
                    Enable Form
                  </label>
                  <button
                    onClick={() => handleFormSettingChange(formKey, 'enabled')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      formSettings[formKey]?.enabled
                        ? 'bg-green-500 text-white hover:bg-green-600 shadow-sm'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    {formSettings[formKey]?.enabled ? (
                      <><i className="i-fa6-solid-check text-xs"></i> Enabled</>
                    ) : (
                      <><i className="i-fa6-solid-xmark text-xs"></i> Disabled</>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-white/60 dark:bg-gray-800/60">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <i className="i-fa6-solid-reply text-xs text-gray-400"></i>
                    Auto Response
                  </label>
                  <button
                    onClick={() => handleFormSettingChange(formKey, 'autoResponse')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      formSettings[formKey]?.autoResponse
                        ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-sm'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    {formSettings[formKey]?.autoResponse ? (
                      <><i className="i-fa6-solid-check text-xs"></i> On</>
                    ) : (
                      <><i className="i-fa6-solid-xmark text-xs"></i> Off</>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-white/60 dark:bg-gray-800/60">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <i className="i-fa6-solid-bell text-xs text-gray-400"></i>
                    Notify Admin
                  </label>
                  <button
                    onClick={() => handleFormSettingChange(formKey, 'notifyAdmin')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      formSettings[formKey]?.notifyAdmin
                        ? 'bg-purple-500 text-white hover:bg-purple-600 shadow-sm'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    {formSettings[formKey]?.notifyAdmin ? (
                      <><i className="i-fa6-solid-check text-xs"></i> On</>
                    ) : (
                      <><i className="i-fa6-solid-xmark text-xs"></i> Off</>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className={`text-xs font-medium flex items-center gap-1.5 ${
                  formSettings[formKey]?.enabled 
                    ? 'text-green-700 dark:text-green-400' 
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {formSettings[formKey]?.enabled ? (
                    <><i className="i-fa6-solid-circle-check"></i> Form is active and accepting responses</>
                  ) : (
                    <><i className="i-fa6-solid-circle-xmark"></i> Form is currently disabled</>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/50 rounded-xl p-5 flex items-start gap-3">
          <i className="i-fa6-solid-circle-info text-blue-600 dark:text-blue-400 mt-0.5"></i>
          <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
            <strong>Note:</strong> Disabling a form will prevent new responses from being collected. Auto Response sends automatic email replies to new submissions. Notify Admin enables email alerts for new submissions.
          </p>
        </div>
      </div>
    );
  };

  // Toggle submission selection
  const toggleSubmissionSelection = (rowIndex) => {
    const newSelected = new Set(selectedSubmissions);
    if (newSelected.has(rowIndex)) {
      newSelected.delete(rowIndex);
    } else {
      newSelected.add(rowIndex);
    }
    setSelectedSubmissions(newSelected);
  };

  // Select all submissions
  const selectAllSubmissions = () => {
    if (selectedSubmissions.size === responses[selectedForm].length) {
      setSelectedSubmissions(new Set());
    } else {
      setSelectedSubmissions(new Set(responses[selectedForm].map((_, i) => i)));
    }
  };

  // Bulk email send
  const handleBulkEmail = async () => {
    if (selectedSubmissions.size === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'No Submissions Selected',
        text: 'Please select at least one submission to send bulk emails'
      });
      return;
    }

    const result = await Swal.fire({
      title: 'Send Bulk Email',
      html: `
        <div class="text-left">
          <p class="mb-4"><strong>Recipients:</strong> ${selectedSubmissions.size} selected</p>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input id="bulkSubject" class="w-full px-3 py-2 border rounded-lg" 
                   value="Update from Mary Nyangweso Foundation">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea id="bulkMessage" class="w-full px-3 py-2 border rounded-lg" rows="6">
Dear Friend,

We wanted to reach out to you with an important update regarding our initiatives.

Thank you for your continued support!

Best regards,
Mary Nyangweso Foundation Team
            </textarea>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send to All',
      confirmButtonColor: '#2563eb',
      width: '600px',
      preConfirm: () => {
        const subject = document.getElementById('bulkSubject').value;
        const message = document.getElementById('bulkMessage').value;

        if (!subject || !message) {
          Swal.showValidationMessage('Please fill in both subject and message');
          return false;
        }

        return { subject, message };
      }
    });

    if (result.isConfirmed) {
      Swal.fire({
        title: 'Sending Emails...',
        text: `Sending to ${selectedSubmissions.size} recipients`,
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      try {
        const recipients = Array.from(selectedSubmissions).map(idx => ({
          idx,
          email: responses[selectedForm][idx][2] || responses[selectedForm][idx][3],
          name: responses[selectedForm][idx][1]
        }));

        let successCount = 0;
        let failureCount = 0;

        for (const recipient of recipients) {
          try {
            await sendEmail({
              to_email: recipient.email,
              to_name: recipient.name,
              message: result.value.message,
              formType: selectedForm,
              reply_to: 'marynyangwesofoundation@gmail.com'
            });
            successCount++;
          } catch (error) {
            failureCount++;
          }
        }

        setSelectedSubmissions(new Set());

        await Swal.fire({
          icon: 'success',
          title: 'Bulk Email Sent!',
          html: `<p>Successfully sent: <strong>${successCount}</strong></p>
                 <p>Failed: <strong>${failureCount}</strong></p>`,
          confirmButtonColor: '#16a34a'
        });
      } catch (error) {
        await Swal.fire({
          icon: 'error',
          title: 'Error sending bulk emails',
          text: error.message,
          confirmButtonColor: '#d33'
        });
      }
    }
  };

  // Update form settings
  const handleFormSettingChange = async (form, setting) => {
    const newSettings = {
      ...formSettings,
      [form]: {
        ...formSettings[form],
        [setting]: !formSettings[form][setting]
      }
    };
    setFormSettings(newSettings);
    localStorage.setItem('formSettings', JSON.stringify(newSettings));

    Swal.fire({
      icon: 'success',
      title: 'Settings Updated',
      text: `${form} form settings saved`,
      timer: 1500,
      showConfirmButton: false
    });
  };

  // Load form settings on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('formSettings');
    if (savedSettings) {
      try {
        setFormSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error('Error loading form settings:', e);
      }
    }
  }, []);

  return (
    <div className="space-y-6 max-w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <span className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <i className="i-fa6-solid-table-cells text-primary"></i>
            </span>
            Form Submissions
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
            View and manage responses from all forms
          </p>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => loadAllResponses()}
            className="px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex-1 md:flex-none justify-center"
            disabled={loading}
          >
            <i className={`i-fa6-solid-rotate ${loading ? 'animate-spin' : ''}`}></i>
            Refresh Data
          </button>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow active:scale-95 flex-1 md:flex-none justify-center"
          >
            <i className="i-fa6-solid-file-export"></i>
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200 group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <i className="i-fa6-solid-users text-green-600 dark:text-green-400 text-lg md:text-xl"></i>
            </div>
            <div>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">Total Responses</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200 group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <i className="i-fa6-solid-check-circle text-blue-600 dark:text-blue-400 text-lg md:text-xl"></i>
            </div>
            <div>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">Contacted</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.contacted}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200 group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <i className="i-fa6-solid-clock text-yellow-600 dark:text-yellow-400 text-lg md:text-xl"></i>
            </div>
            <div>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">Not Contacted</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200 group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <i className="i-fa6-solid-calendar-day text-purple-600 dark:text-purple-400 text-lg md:text-xl"></i>
            </div>
            <div>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">New Today</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.newToday}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="flex flex-wrap gap-1 p-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          {[
            { key: 'submissions', label: 'Submissions', icon: 'i-fa6-solid-table-cells' },
            { key: 'analytics', label: 'Analytics', icon: 'i-fa6-solid-chart-line' },
            { key: 'bulkemail', label: 'Bulk Email', icon: 'i-fa6-solid-envelope' },
            { key: 'settings', label: 'Settings', icon: 'i-fa6-solid-sliders' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all duration-200 text-sm ${
                activeTab === tab.key
                  ? 'bg-white dark:bg-gray-700 text-primary shadow-sm border border-gray-200 dark:border-gray-600'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50'
              }`}
            >
              <i className={tab.icon}></i>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 md:p-6">
          {activeTab === 'submissions' && (
            <div className="space-y-6">
              {/* Form Type Tabs */}
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex flex-wrap gap-1">
                  {Object.entries(FORMS_CONFIG).map(([key, config]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedForm(key)}
                      className={`px-4 py-3 rounded-t-lg font-medium flex items-center gap-2 transition-all duration-200 text-sm ${
                        selectedForm === key
                          ? 'bg-white dark:bg-gray-800 border-t-2 border-x border-gray-200 dark:border-gray-700 text-primary shadow-sm'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                      }`}
                    >
                      <i className={`${config.icon} ${config.color}`}></i>
                      <span className="hidden sm:inline">{config.name}</span>
                      <span className="sm:hidden">{config.name.split(' ')[0]}</span>
                      <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-semibold px-2 py-0.5 rounded-full">
                        {perFormStats[key]?.count ?? responses[key]?.length ?? 0}
                      </span>
                      {perFormStats[key]?.newToday > 0 && (
                        <span className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 text-xs font-semibold px-2 py-0.5 rounded-full animate-pulse">
                          +{perFormStats[key].newToday} new
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Table Container */}
              <div className={`rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden ${FORMS_CONFIG[selectedForm].bgColor}`}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px]">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700">
                        <th className="py-3 px-4 text-left w-12">
                          <input 
                            type="checkbox" 
                            checked={selectedSubmissions.size === responses[selectedForm].length && responses[selectedForm].length > 0}
                            onChange={selectAllSubmissions}
                            className="w-4 h-4 text-primary rounded border-gray-300 dark:border-gray-600 cursor-pointer focus:ring-2 focus:ring-primary/50"
                          />
                        </th>
                        {FORMS_CONFIG[selectedForm].fields.map((field, index) => (
                          <th 
                            key={index} 
                            className="py-3 px-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap"
                          >
                            {field}
                          </th>
                        ))}
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {loading ? (
                        <tr>
                          <td colSpan={FORMS_CONFIG[selectedForm].fields.length + 2} className="py-12 text-center">
                            <div className="inline-flex flex-col items-center gap-3">
                              <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent"></div>
                              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Loading submissions...</p>
                            </div>
                          </td>
                        </tr>
                      ) : responses[selectedForm]?.length === 0 ? (
                        <tr>
                          <td colSpan={FORMS_CONFIG[selectedForm].fields.length + 2} className="py-16 text-center">
                            <div className="inline-flex flex-col items-center gap-3">
                              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                                <i className="i-fa6-solid-inbox text-3xl text-gray-400 dark:text-gray-500"></i>
                              </div>
                              <p className="text-gray-900 dark:text-white font-semibold text-lg">No submissions yet</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                                Form responses will appear here once submitted. Check back later or refresh the data.
                              </p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        responses[selectedForm].slice(0, 20).map((row, rowIndex) => (
                          <tr 
                            key={rowIndex} 
                            className={`transition-colors duration-150 ${
                              selectedSubmissions.has(rowIndex) 
                                ? 'bg-primary/5 dark:bg-primary/10' 
                                : 'hover:bg-white/80 dark:hover:bg-gray-800/80'
                            }`}
                          >
                            <td className="py-3 px-4">
                              <input 
                                type="checkbox" 
                                checked={selectedSubmissions.has(rowIndex)}
                                onChange={() => toggleSubmissionSelection(rowIndex)}
                                className="w-4 h-4 text-primary rounded border-gray-300 dark:border-gray-600 cursor-pointer focus:ring-2 focus:ring-primary/50"
                              />
                            </td>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex} className="py-3 px-4">
                                {cellIndex === 0 ? (
                                  <div className="text-sm text-gray-600 dark:text-gray-400">
                                    <span className="font-medium">{new Date(cell).toLocaleDateString()}</span>
                                    <span className="text-xs text-gray-400 dark:text-gray-500 block mt-0.5">
                                      {new Date(cell).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </span>
                                  </div>
                                ) : cellIndex === 5 ? (
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${
                                      cell === 'Contacted'
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                        : cell === 'In Progress'
                                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                    }`}>
                                      <span className={`w-1.5 h-1.5 rounded-full ${
                                        cell === 'Contacted' ? 'bg-green-500' : cell === 'In Progress' ? 'bg-yellow-500' : 'bg-red-500'
                                      }`}></span>
                                      {cell || 'Not Contacted'}
                                    </span>
                                    <select
                                      value={cell || 'Not Contacted'}
                                      onChange={(e) => handleStatusChange(rowIndex, e.target.value)}
                                      className="text-xs border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                                    >
                                      <option value="Contacted">Contacted</option>
                                      <option value="In Progress">In Progress</option>
                                      <option value="Not Contacted">Not Contacted</option>
                                    </select>
                                  </div>
                                ) : cellIndex === 4 && selectedForm === 'spread' ? (
                                  <div className="flex flex-wrap gap-1">
                                    {cell?.split(',').map((platform, i) => (
                                      <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium border border-gray-200 dark:border-gray-600">
                                        {platform.trim()}
                                      </span>
                                    ))}
                                  </div>
                                ) : cellIndex === 2 || cellIndex === 3 ? (
                                  <a 
                                    href={`mailto:${cell}`} 
                                    className="text-primary hover:text-primary/80 hover:underline break-all text-sm font-medium transition-colors"
                                  >
                                    {cell}
                                  </a>
                                ) : (
                                  <div className="max-w-[200px] truncate text-sm text-gray-700 dark:text-gray-300" title={cell}>
                                    {cell}
                                  </div>
                                )}
                              </td>
                            ))}
                            <td className="py-3 px-4">
                              <div className="flex gap-2 flex-wrap">
                                <button
                                  onClick={() => handleAddNote(rowIndex)}
                                  className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-medium hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200 flex items-center gap-1.5 border border-blue-200 dark:border-blue-800/50"
                                >
                                  <i className="i-fa6-solid-note-sticky"></i>
                                  Note
                                </button>
                                <button
                                  onClick={() => handleSendEmail(
                                    row[2] || row[3], 
                                    row[1] || row[2] || 'Valued Supporter'
                                  )}
                                  className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium hover:bg-primary/20 transition-colors duration-200 flex items-center gap-1.5 border border-primary/20"
                                >
                                  <i className="i-fa6-solid-envelope"></i>
                                  Email
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {responses[selectedForm]?.length > 0 && (
                  <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Showing <span className="font-semibold">{Math.min(responses[selectedForm].length, 20)}</span> of <span className="font-semibold">{responses[selectedForm].length}</span> submissions
                      </p>
                      {responses[selectedForm].length > 20 && (
                        <button
                          onClick={() => loadAllResponses()}
                          className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-primary/5 transition-colors"
                        >
                          Load more <i className="i-fa6-solid-arrow-down"></i>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button 
                  onClick={() => setActiveTab('analytics')}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-primary/20 transition-all duration-200 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <i className="i-fa6-solid-chart-bar text-blue-600 dark:text-blue-400 text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors">Analytics</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">View submission trends</p>
                    </div>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('bulkemail')}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-primary/20 transition-all duration-200 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <i className="i-fa6-solid-envelope-open-text text-green-600 dark:text-green-400 text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors">Bulk Email</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Send emails to multiple recipients</p>
                    </div>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-primary/20 transition-all duration-200 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <i className="i-fa6-solid-sliders text-purple-600 dark:text-purple-400 text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors">Form Settings</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Configure form integrations</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && renderAnalytics()}

          {activeTab === 'bulkemail' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                  <i className="i-fa6-solid-envelope text-green-600 dark:text-green-400"></i>
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Send Bulk Email</h3>
              </div>

              {selectedSubmissions.size === 0 ? (
                <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800/50 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="i-fa6-solid-circle-info text-2xl text-yellow-600 dark:text-yellow-400"></i>
                  </div>
                  <p className="text-lg font-semibold text-yellow-900 dark:text-yellow-300 mb-2">No submissions selected</p>
                  <p className="text-sm text-yellow-800 dark:text-yellow-400 max-w-md mx-auto">
                    Go to the Submissions tab and check the boxes next to the entries you want to email
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/50 rounded-xl p-5 flex items-center gap-3">
                    <i className="i-fa6-solid-circle-check text-green-600 dark:text-green-400 text-xl"></i>
                    <p className="text-green-900 dark:text-green-300 font-semibold">
                      {selectedSubmissions.size} submission(s) selected
                    </p>
                  </div>

                  <button
                    onClick={handleBulkEmail}
                    className="w-full px-6 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.98]"
                  >
                    <i className="i-fa6-solid-paper-plane"></i>
                    Send Email to {selectedSubmissions.size} Recipient(s)
                  </button>

                  <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <i className="i-fa6-solid-list text-primary"></i>
                      Selected Recipients
                    </h4>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {Array.from(selectedSubmissions).map((idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <i className="i-fa6-solid-check text-green-500"></i>
                          <span className="font-medium">{responses[selectedForm][idx][1]}</span>
                          <span className="text-gray-400">—</span>
                          <span className="text-gray-500">{responses[selectedForm][idx][2] || responses[selectedForm][idx][3]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && renderFormSettings()}
        </div>
      </div>
    </div>
  );
};

export default GoogleFormsIntegration;
