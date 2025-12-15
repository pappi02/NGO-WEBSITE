// src/utils/googleFormsApi.js
import Swal from 'sweetalert2';

// Configuration from .env
const CONFIG = {
  volunteer: {
    sheetUrl: import.meta.env.VITE_VOLUNTEER_FORM_URL,
    fallbackEmail: import.meta.env.VITE_VOLUNTEER_FALLBACK_EMAIL,
    fields: {
      fullName: import.meta.env.VITE_VOLUNTEER_FULLNAME_ENTRY,
      email: import.meta.env.VITE_VOLUNTEER_EMAIL_ENTRY,
      phone: import.meta.env.VITE_VOLUNTEER_PHONE_ENTRY,
      skills: import.meta.env.VITE_VOLUNTEER_SKILLS_ENTRY
    }
  },
  partner: {
    sheetUrl: import.meta.env.VITE_PARTNER_FORM_URL,
    fallbackEmail: import.meta.env.VITE_PARTNER_FALLBACK_EMAIL,
    fields: {
      organization: import.meta.env.VITE_PARTNER_ORGANIZATION_ENTRY,
      contactPerson: import.meta.env.VITE_PARTNER_CONTACTPERSON_ENTRY,
      email: import.meta.env.VITE_PARTNER_EMAIL_ENTRY,
      proposal: import.meta.env.VITE_PARTNER_PROPOSAL_ENTRY
    }
  },
  spread: {
    sheetUrl: import.meta.env.VITE_SPREAD_FORM_URL,
    fallbackEmail: import.meta.env.VITE_SPREAD_FALLBACK_EMAIL,
    fields: {
      fullName: import.meta.env.VITE_SPREAD_FULLNAME_ENTRY,
      email: import.meta.env.VITE_SPREAD_EMAIL_ENTRY,
      platforms: import.meta.env.VITE_SPREAD_PLATFORMS_ENTRY
    }
  }
};

// Mock data for development (remove in production)
const MOCK_DATA = {
  volunteer: [
    ['2024-01-15T10:30:00', 'John Doe', 'john@example.com', '+1234567890', 'Teaching, Mentoring', 'Pending', ''],
    ['2024-01-14T14:20:00', 'Jane Smith', 'jane@example.com', '+9876543210', 'Graphic Design, Social Media', 'Contacted', 'Follow up scheduled'],
    ['2024-01-13T09:15:00', 'Robert Johnson', 'robert@example.com', '+1122334455', 'Fundraising, Event Planning', 'Pending', 'Needs interview']
  ],
  partner: [
    ['2024-01-15T11:45:00', 'Tech Solutions Inc', 'Sarah Wilson', 'sarah@techsolutions.com', 'We want to sponsor educational programs', 'Pending', ''],
    ['2024-01-14T16:30:00', 'Community Builders NGO', 'Michael Brown', 'michael@community.org', 'Partnership for youth empowerment projects', 'Contacted', 'Meeting scheduled']
  ],
  spread: [
    ['2024-01-15T13:20:00', 'Emily Davis', 'emily@example.com', 'Twitter, Facebook, Instagram', 'Pending', ''],
    ['2024-01-14T10:10:00', 'David Miller', 'david@example.com', 'LinkedIn, Email', 'Contacted', 'Active promoter']
  ]
};

// Fetch form responses
export const fetchFormResponses = async (formType) => {
  const config = CONFIG[formType];
  
  if (!config) {
    throw new Error(`Invalid form type: ${formType}`);
  }

  // For development, return mock data
  if (import.meta.env.VITE_ENV === 'dev') {
    console.log(`Using mock data for ${formType} form`);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return MOCK_DATA[formType] || [];
  }

  try {
    // Note: Google Forms doesn't have a direct API to fetch submissions
    // You need to use Google Sheets API or Google Apps Script
    // This is a placeholder for your actual implementation
    
    const response = await fetch(`/api/forms/${formType}/responses`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch responses: ${response.status}`);
    }
    
    const data = await response.json();
    return data.responses || [];
  } catch (error) {
    console.error('Error fetching form responses:', error);
    
    // Fallback to mock data if API fails
    if (import.meta.env.VITE_ENV === 'dev') {
      return MOCK_DATA[formType] || [];
    }
    
    throw error;
  }
};

// Export to CSV
export const exportToCSV = (data, filename = 'form_submissions.csv') => {
  if (!data || data.length === 0) {
    Swal.fire({
      icon: 'warning',
      title: 'No Data',
      text: 'There is no data to export',
      confirmButtonColor: '#f59e0b'
    });
    return;
  }

  // Convert data to CSV format
  const csvContent = data.map(row => 
    row.map(cell => `"${(cell || '').toString().replace(/"/g, '""')}"`).join(',')
  ).join('\n');

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  Swal.fire({
    icon: 'success',
    title: 'Exported Successfully',
    text: `File "${filename}" downloaded`,
    timer: 1500,
    showConfirmButton: false
  });
};

// Mark submission as contacted
export const markSubmissionAsContacted = async (formType, rowIndex) => {
  try {
    // In a real implementation, this would update your database
    console.log(`Marking ${formType} submission ${rowIndex} as contacted`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return { success: true };
  } catch (error) {
    console.error('Error marking as contacted:', error);
    throw error;
  }
};

// Add note to submission
export const addSubmissionNote = async (formType, rowIndex, note) => {
  try {
    console.log(`Adding note to ${formType} submission ${rowIndex}:`, note);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return { success: true };
  } catch (error) {
    console.error('Error adding note:', error);
    throw error;
  }
};

// Get form statistics
export const getFormStatistics = async (formType) => {
  const responses = await fetchFormResponses(formType);
  
  const today = new Date().toISOString().split('T')[0];
  const lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  const stats = {
    total: responses.length,
    contacted: responses.filter(r => r[5] === 'Contacted').length,
    pending: responses.filter(r => !r[5] || r[5] === 'Pending').length,
    newToday: responses.filter(r => {
      const date = new Date(r[0]).toISOString().split('T')[0];
      return date === today;
    }).length,
    lastWeek: responses.filter(r => {
      const date = new Date(r[0]).toISOString().split('T')[0];
      return date >= lastWeek;
    }).length
  };
  
  return stats;
};

// Send email to multiple recipients
export const sendBulkEmail = async (recipients, subject, template) => {
  Swal.fire({
    title: 'Send Bulk Email',
    html: `
      <div class="text-left">
        <p class="mb-4">This will send email to <strong>${recipients.length}</strong> recipients.</p>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
          <input id="bulkSubject" class="w-full px-3 py-2 border rounded-lg" value="${subject}">
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Message Template</label>
          <textarea id="bulkMessage" class="w-full px-3 py-2 border rounded-lg" rows="6">${template}</textarea>
        </div>
        <div class="text-sm text-gray-600">
          <p><strong>Available variables:</strong></p>
          <ul class="list-disc pl-5 mt-1">
            <li>{{name}} - Recipient's name</li>
            <li>{{email}} - Recipient's email</li>
            <li>{{date}} - Submission date</li>
          </ul>
        </div>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: 'Send Emails',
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
  }).then((result) => {
    if (result.isConfirmed) {
      // Simulate sending emails
      console.log('Bulk email would be sent:', {
        recipients: recipients.length,
        subject: result.value.subject,
        template: result.value.message
      });
      
      Swal.fire({
        icon: 'success',
        title: 'Emails Queued',
        text: `${recipients.length} emails have been queued for sending.`,
        confirmButtonColor: '#16a34a'
      });
    }
  });
};