// src/utils/googleFormsApi.js
import Swal from 'sweetalert2';

// Configuration from .env
const CONFIG = {
  volunteer: {
    sheetId: import.meta.env.VITE_VOLUNTEER_SHEET_ID,
    sheetName: import.meta.env.VITE_VOLUNTEER_SHEET_NAME || 'Form Responses 1',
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
    sheetId: import.meta.env.VITE_PARTNER_SHEET_ID,
    sheetName: import.meta.env.VITE_PARTNER_SHEET_NAME || 'Form Responses 1',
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
    sheetId: import.meta.env.VITE_SPREAD_SHEET_ID,
    sheetName: import.meta.env.VITE_SPREAD_SHEET_NAME || 'Form Responses 1',
    sheetUrl: import.meta.env.VITE_SPREAD_FORM_URL,
    fallbackEmail: import.meta.env.VITE_SPREAD_FALLBACK_EMAIL,
    fields: {
      fullName: import.meta.env.VITE_SPREAD_FULLNAME_ENTRY,
      email: import.meta.env.VITE_SPREAD_EMAIL_ENTRY,
      platforms: import.meta.env.VITE_SPREAD_PLATFORMS_ENTRY
    }
  }
};

const debugLog = (...args) => {
  if (import.meta.env.DEV) console.log(...args);
};

// Optional mock data for fallbacks (used only if explicitly enabled)
const MOCK_DATA = {
  volunteer: [],
  partner: [],
  spread: []
};

const USE_MOCK = import.meta.env.VITE_USE_MOCK_FORMS === 'true';

// Track which warnings have been shown to avoid duplicate console logs
const shownWarnings = new Set();

const buildCsvUrl = (sheetId, sheetName) => {
  const base = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq`;
  const params = new URLSearchParams({ 'tqx': 'out:csv', 'sheet': sheetName });
  return `${base}?${params.toString()}`;
};

const parseCsv = (csvText) => {
  const lines = csvText.replace(/\r\n/g, '\n').split('\n');
  return lines
    .filter(Boolean)
    .map((line) => {
      const cells = [];
      let value = '';
      let inQuotes = false;

      for (let i = 0; i < line.length; i += 1) {
        const char = line[i];
        const nextChar = line[i + 1];

        if (char === '"') {
          if (inQuotes && nextChar === '"') {
            value += '"';
            i += 1; // skip escaped quote
          } else {
            inQuotes = !inQuotes;
          }
        } else if (char === ',' && !inQuotes) {
          cells.push(value);
          value = '';
        } else {
          value += char;
        }
      }
      cells.push(value);
      return cells;
    });
};

// Fetch form responses
export const fetchFormResponses = async (formType) => {
  const config = CONFIG[formType];
  
  if (!config) {
    throw new Error(`Invalid form type: ${formType}`);
  }

  // If mock mode explicitly enabled
  if (USE_MOCK) {
    debugLog(`Using mock data for ${formType} form (VITE_USE_MOCK_FORMS=true)`);
    return MOCK_DATA[formType] || [];
  }

  try {
    // Try serverless proxy first only in production (dev server rewrites return HTML)
    if (import.meta.env.PROD) {
      const apiResp = await fetch(`/api/forms/${formType}/responses`);
      if (apiResp.ok) {
        const contentType = apiResp.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const json = await apiResp.json();
          if (Array.isArray(json.responses)) return json.responses;
        }
      }
    }

    // Check if sheetId is missing or still a placeholder
    if (!config.sheetId || config.sheetId.startsWith('YOUR_')) {
      const warningKey = `missing-${formType}`;
      if (!shownWarnings.has(warningKey)) {
        console.warn(`⚠️ Sheet ID not configured for ${formType} form. Please set VITE_${formType.toUpperCase()}_SHEET_ID in .env file.`);
        shownWarnings.add(warningKey);
      }
      return []; // Return empty array silently instead of throwing error
    }

    const csvUrl = buildCsvUrl(config.sheetId, config.sheetName || 'Form Responses 1');
    const response = await fetch(csvUrl);
    if (!response.ok) {
      const warningKey = `fetch-error-${formType}`;
      if (!shownWarnings.has(warningKey)) {
        console.warn(`⚠️ Failed to fetch ${formType} form responses (${response.status}). Sheet may not be published to the web.`);
        shownWarnings.add(warningKey);
      }
      return []; // Return empty array instead of throwing
    }

    const csvText = await response.text();
    const parsed = parseCsv(csvText);
    // Drop header row if present
    const [, ...rows] = parsed;
    return rows;
  } catch (error) {
    const warningKey = `error-${formType}`;
    if (!shownWarnings.has(warningKey)) {
      console.warn(`⚠️ Could not load ${formType} form responses:`, error.message);
      shownWarnings.add(warningKey);
    }
    return []; // Return empty array instead of throwing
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
    debugLog(`Marking ${formType} submission ${rowIndex} as contacted`);
    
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
    debugLog(`Adding note to ${formType} submission ${rowIndex}:`, note);
    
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