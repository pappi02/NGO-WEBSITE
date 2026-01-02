// Serverless function to send emails via backend
// This is a Vercel Edge Function that uses Resend or native email service

import { getEmailTemplate, getEmailSubject } from '../src/utils/emailTemplates.js';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { to_email, to_name, message, formType = 'volunteer', reply_to } = req.body;

    // Validate inputs
    if (!to_email || !to_name || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Import EmailJS for backend sending
    const emailjs = await import('@emailjs/browser');

    // Initialize with service credentials from environment
    const serviceId = process.env.VITE_EMAILJS_SERVICE_ID;
    const publicKey = process.env.VITE_EMAILJS_PUBLIC_KEY;
    const templateId = process.env.VITE_EMAILJS_TEMPLATE_ID || 'default';

    if (!serviceId || !publicKey) {
      console.error('❌ EmailJS credentials not configured in environment');
      return res.status(500).json({ 
        error: 'Email service not configured',
        details: 'Missing VITE_EMAILJS_SERVICE_ID or VITE_EMAILJS_PUBLIC_KEY'
      });
    }

    emailjs.default.init(publicKey);

    // Generate custom HTML template
    const htmlContent = getEmailTemplate(formType, to_name, message);
    const subject = getEmailSubject(formType);

    // Send email through EmailJS
    const response = await emailjs.default.send(
      serviceId,
      templateId,
      {
        to_email,
        to_name,
        subject,
        html_message: htmlContent,
        reply_to: reply_to || 'marynyangwesofoundation@gmail.com',
        from_name: 'Mary Nyangweso Foundation'
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Email sent successfully!',
      emailId: response?.response?.messageId || 'unknown'
    });

  } catch (error) {
    console.error('❌ Backend email error:', error);

    return res.status(500).json({
      success: false,
      error: 'Failed to send email',
      details: error.message || 'Unknown error',
      helpUrl: 'https://dashboard.emailjs.com/admin/templates'
    });
  }
}
