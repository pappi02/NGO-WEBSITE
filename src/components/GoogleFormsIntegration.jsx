// src/components/Admin/GoogleFormsIntegration.jsx
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { 
  fetchFormResponses, 
  exportToCSV, 
  markSubmissionAsContacted,
  addSubmissionNote 
} from '../utils/googleFormsApi.js';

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
  const [selectedForm, setSelectedForm] = useState('volunteer');
  const [stats, setStats] = useState({
    total: 0,
    contacted: 0,
    pending: 0,
    newToday: 0
  });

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
      const pending = data.filter(row => !row[5] || row[5] === 'Pending').length;
      const newToday = data.filter(row => {
        const parsed = new Date(row[0]);
        if (Number.isNaN(parsed)) return false;
        return parsed.toISOString().split('T')[0] === today;
      }).length;

      perForm[type] = { count: data.length, newToday };
      totals.total += data.length;
      totals.contacted += contacted;
      totals.pending += pending;
      totals.newToday += newToday;
    });

    return { stats: totals, perForm };
  };

  const applyStats = (dataByForm) => {
    const { stats: aggregatedStats, perForm } = computeStats(dataByForm);
    setStats(aggregatedStats);
    setPerFormStats(perForm);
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
  const handleSendEmail = (email, name) => {
    Swal.fire({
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
    }).then((result) => {
      if (result.isConfirmed) {
        // Simulate email sending (integrate with your email service)
        console.log('Email would be sent:', {
          to: email,
          subject: result.value.subject,
          body: result.value.message
        });
        
        Swal.fire({
          icon: 'success',
          title: 'Email Ready',
          text: 'Email composed successfully. Integrate with your email service to send.',
          confirmButtonColor: '#16a34a'
        });
      }
    });
  };

  // Export to CSV
  const handleExportCSV = () => {
    exportToCSV(responses[selectedForm], `${selectedForm}_submissions_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // Initialize
  useEffect(() => {
    loadAllResponses();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <i className="i-fa6-solid-table-cells text-primary"></i>
            Form Submissions
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            View and manage responses from all forms
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => loadAllResponses()}
            className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
            disabled={loading}
          >
            <i className={`i-fa6-solid-rotate ${loading ? 'animate-spin' : ''}`}></i>
            Refresh Data
          </button>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            <i className="i-fa6-solid-file-export"></i>
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-3">
              <i className="i-fa6-solid-users text-green-600 dark:text-green-400"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Responses</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
              <i className="i-fa6-solid-check-circle text-blue-600 dark:text-blue-400"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Contacted</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.contacted}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mr-3">
              <i className="i-fa6-solid-clock text-yellow-600 dark:text-yellow-400"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.pending}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
              <i className="i-fa6-solid-calendar-day text-purple-600 dark:text-purple-400"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">New Today</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.newToday}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Selection Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex flex-wrap gap-2">
          {Object.entries(FORMS_CONFIG).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setSelectedForm(key)}
              className={`px-4 py-3 rounded-t-lg font-medium flex items-center gap-2 transition-colors ${
                selectedForm === key
                  ? 'bg-white dark:bg-gray-800 border-t border-x border-gray-200 dark:border-gray-700 text-primary'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
              }`}
            >
              <i className={`${config.icon} ${config.color}`}></i>
              {config.name}
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-semibold px-2 py-1 rounded-full">
                {perFormStats[key]?.count ?? responses[key]?.length ?? 0}
              </span>
              {perFormStats[key]?.newToday > 0 && (
                <span className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 text-xs font-semibold px-2 py-1 rounded-full">
                  +{perFormStats[key].newToday} new
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Responses Table */}
      <div className={`rounded-xl shadow overflow-hidden ${FORMS_CONFIG[selectedForm].bgColor}`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800/50">
                {FORMS_CONFIG[selectedForm].fields.map((field, index) => (
                  <th 
                    key={index} 
                    className="py-3 px-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
                  >
                    {field}
                  </th>
                ))}
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan={FORMS_CONFIG[selectedForm].fields.length + 1} className="py-8 text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Loading submissions...</p>
                  </td>
                </tr>
              ) : responses[selectedForm]?.length === 0 ? (
                <tr>
                  <td colSpan={FORMS_CONFIG[selectedForm].fields.length + 1} className="py-8 text-center">
                    <i className="i-fa6-solid-inbox text-3xl text-gray-300 dark:text-gray-600 mb-3"></i>
                    <p className="text-gray-500 dark:text-gray-400">No submissions yet</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                      Form responses will appear here once submitted
                    </p>
                  </td>
                </tr>
              ) : (
                responses[selectedForm].slice(0, 20).map((row, rowIndex) => (
                  <tr 
                    key={rowIndex} 
                    className="hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="py-3 px-4">
                        {cellIndex === 0 ? (
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {new Date(cell).toLocaleDateString()}
                            <br />
                            <span className="text-xs">{new Date(cell).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          </div>
                        ) : cellIndex === 5 ? (
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            cell === 'Contacted' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                          }`}>
                            {cell || 'Pending'}
                          </span>
                        ) : cellIndex === 4 && selectedForm === 'spread' ? (
                          <div className="flex flex-wrap gap-1">
                            {cell?.split(',').map((platform, i) => (
                              <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                                {platform.trim()}
                              </span>
                            ))}
                          </div>
                        ) : cellIndex === 2 || cellIndex === 3 ? (
                          <a 
                            href={`mailto:${cell}`} 
                            className="text-primary hover:underline break-all"
                          >
                            {cell}
                          </a>
                        ) : (
                          <div className="max-w-xs truncate" title={cell}>
                            {cell}
                          </div>
                        )}
                      </td>
                    ))}
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleMarkContacted(rowIndex)}
                          className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium hover:bg-green-200 dark:hover:bg-green-800/50 transition-colors flex items-center gap-1"
                          disabled={row[5] === 'Contacted'}
                        >
                          <i className="i-fa6-solid-check text-xs"></i>
                          Contacted
                        </button>
                        <button
                          onClick={() => handleAddNote(rowIndex)}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-colors flex items-center gap-1"
                        >
                          <i className="i-fa6-solid-note-sticky text-xs"></i>
                          Note
                        </button>
                        <button
                          onClick={() => handleSendEmail(
                            row[2] || row[3], 
                            row[1] || row[2] || 'Valued Supporter'
                          )}
                          className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1"
                        >
                          <i className="i-fa6-solid-envelope text-xs"></i>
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

        {/* Table Footer */}
        {responses[selectedForm]?.length > 0 && (
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing {Math.min(responses[selectedForm].length, 20)} of {responses[selectedForm].length} submissions
              </p>
              {responses[selectedForm].length > 20 && (
                <button
                  onClick={() => loadAllResponses()}
                  className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1"
                >
                  Load more <i className="i-fa6-solid-arrow-down"></i>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <i className="i-fa6-solid-chart-bar text-blue-600 dark:text-blue-400 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Analytics</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">View submission trends</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <i className="i-fa6-solid-envelope-open-text text-green-600 dark:text-green-400 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Bulk Email</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Send emails to multiple recipients</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <i className="i-fa6-solid-sliders text-purple-600 dark:text-purple-400 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Form Settings</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Configure form integrations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleFormsIntegration;