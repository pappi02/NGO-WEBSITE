// Email Service using Backend API with EmailJS + Fallback
// Emails are sent via Vercel serverless function (api/send-email.js)
// Custom HTML templates are created in emailTemplates.js for full control over design

import { getEmailSubject } from './emailTemplates.js';

const debugLog = (...args) => {
  if (import.meta.env.DEV) console.log(...args);
};

/**
 * Send email via backend API with mailto: fallback
 * @param {Object} params - Email parameters
 * @param {string} params.to_email - Recipient email
 * @param {string} params.to_name - Recipient name
 * @param {string} params.message - Email message body
 * @param {string} params.formType - Type of form (volunteer, partner, spread)
 * @param {string} params.reply_to - Reply-to email (foundation email)
 * @returns {Promise<Object>} Result of email send
 */
export const sendEmail = async ({ to_email, to_name, message, formType = 'volunteer', reply_to = 'marynyangwesofoundation@gmail.com' }) => {

  try {
    // Call backend API to send email
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        to_email,
        to_name,
        message,
        formType,
        reply_to
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.details || result.error || 'Failed to send email');
    }

    debugLog('✅ Email sent successfully via backend!');
    
    return {
      success: true,
      method: 'backend-api',
      message: result.message || 'Email sent successfully!',
      response: result
    };

  } catch (error) {
    console.warn('⚠️ Backend API failed, using mailto: fallback', error.message);
    
    // Fallback to mailto: link
    const subject = getEmailSubject(formType);
    const mailtoLink = `mailto:${to_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.open(mailtoLink, '_blank');
    
    return {
      success: true,
      method: 'mailto-fallback',
      message: 'Email client opened. Please send the email manually.',
      error: error.message
    };
  }
};

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
