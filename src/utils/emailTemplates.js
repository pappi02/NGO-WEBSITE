// Custom HTML Email Templates
// These templates are used for sending response emails to form submitters

/**
 * Get HTML email template based on form type
 * @param {string} formType - Type of form (volunteer, partner, spread)
 * @param {string} name - Recipient name
 * @param {string} customMessage - Custom message from admin
 * @returns {string} HTML email content
 */
export const getEmailTemplate = (formType, name, customMessage) => {
  const baseTemplate = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f5f5f5;
        }
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #2a9d8f 0%, #264653 100%);
            color: white;
            padding: 40px 20px;
            text-align: center;
        }
        .header h1 {
            font-size: 28px;
            margin-bottom: 10px;
        }
        .header p {
            font-size: 14px;
            opacity: 0.9;
        }
        .logo {
            height: 60px;
            margin-bottom: 20px;
        }
        .content {
            padding: 40px 30px;
        }
        .greeting {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 20px;
            color: #264653;
        }
        .message-box {
            background-color: #f0f8f7;
            border-left: 4px solid #2a9d8f;
            padding: 20px;
            margin: 25px 0;
            border-radius: 4px;
            line-height: 1.8;
        }
        .info-section {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 4px;
            margin: 20px 0;
            font-size: 14px;
        }
        .info-section h3 {
            color: #2a9d8f;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .footer {
            background-color: #f5f5f5;
            padding: 30px;
            text-align: center;
            border-top: 1px solid #ddd;
            font-size: 13px;
            color: #666;
        }
        .footer a {
            color: #2a9d8f;
            text-decoration: none;
        }
        .footer a:hover {
            text-decoration: underline;
        }
        .social-links {
            margin-top: 20px;
        }
        .social-links a {
            display: inline-block;
            margin: 0 10px;
            color: #2a9d8f;
            text-decoration: none;
            font-weight: 500;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #2a9d8f 0%, #264653 100%);
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 4px;
            margin: 20px 0;
            font-weight: 600;
        }
        .cta-button:hover {
            opacity: 0.9;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>🌍 Mary Nyangweso Foundation</h1>
            <p>Empowering Communities Through Education, Healthcare & Opportunity</p>
        </div>
        
        <div class="content">
            <div class="greeting">Hi ${name},</div>
            
            <div class="message-box">
                ${customMessage}
            </div>
            
            ${getFormSpecificContent(formType)}
            
            <a href="https://www.nyangwesofoundation.org" class="cta-button">
                Visit Our Website →
            </a>
        </div>
        
        <div class="footer">
            <p><strong>Mary Nyangweso Foundation</strong></p>
            <p>
                📍 Ilungu Shopping Centre, Ebukwelo, Vihiga County, Kenya<br>
                📧 <a href="mailto:marynyangwesofoundation@gmail.com">marynyangwesofoundation@gmail.com</a><br>
                📞 +254 722 383923<br>
                🌐 <a href="https://www.nyangwesofoundation.org">www.nyangwesofoundation.org</a>
            </p>
            
            <div class="social-links">
                <a href="https://facebook.com">Facebook</a>
                <a href="https://twitter.com">Twitter</a>
                <a href="https://instagram.com">Instagram</a>
            </div>
            
            <p style="margin-top: 20px; font-size: 12px; color: #999;">
                © 2024 Mary Nyangweso Foundation. All rights reserved.<br>
                This email was sent because you submitted a form on our website.
            </p>
        </div>
    </div>
</body>
</html>
  `;

  return baseTemplate;
};

/**
 * Get form-specific content for email
 * @param {string} formType - Type of form
 * @returns {string} HTML content
 */
const getFormSpecificContent = (formType) => {
  const content = {
    volunteer: `
        <div class="info-section">
            <h3>✨ About Volunteering With Us</h3>
            <p>
                Thank you for your interest in volunteering with the Mary Nyangweso Foundation! 
                Volunteers are the backbone of our mission. Whether you're passionate about education, 
                healthcare, or economic empowerment, we have opportunities for you to make a real difference.
            </p>
            <p style="margin-top: 15px;">
                Our team will review your skills and availability, and we'll be in touch soon to discuss 
                how you can best contribute to our work in Kenya.
            </p>
        </div>
    `,
    partner: `
        <div class="info-section">
            <h3>🤝 Partnership Opportunities</h3>
            <p>
                Thank you for reaching out about partnering with Mary Nyangweso Foundation! 
                We believe that collaborative partnerships amplify our impact and reach more communities.
            </p>
            <p style="margin-top: 15px;">
                We're excited to explore how your organization can work with us to create meaningful change. 
                Our partnership team will review your proposal and be in touch within 3-5 business days 
                to discuss the next steps.
            </p>
        </div>
    `,
    spread: `
        <div class="info-section">
            <h3>📢 Help Spread the Word</h3>
            <p>
                Thank you for offering to help us raise awareness about our mission! 
                Your support in spreading the word helps us reach more people and inspire action.
            </p>
            <p style="margin-top: 15px;">
                We'll be sending you additional resources, social media content, and updates 
                that you can share with your networks. Together, we can create positive change!
            </p>
        </div>
    `
  };

  return content[formType] || content.volunteer;
};

/**
 * Get email subject based on form type
 * @param {string} formType - Type of form
 * @returns {string} Email subject
 */
export const getEmailSubject = (formType) => {
  const subjects = {
    volunteer: '✨ Thank You for Your Interest in Volunteering - Mary Nyangweso Foundation',
    partner: '🤝 Partnership Inquiry Received - Mary Nyangweso Foundation',
    spread: '📢 Thank You for Spreading the Word - Mary Nyangweso Foundation'
  };

  return subjects[formType] || 'Thank You for Contacting Mary Nyangweso Foundation';
};

/**
 * Get default message based on form type
 * @param {string} formType - Type of form
 * @returns {string} Default message
 */
export const getDefaultMessage = (formType) => {
  const messages = {
    volunteer: `
Thank you for reaching out! We've received your volunteer application and truly appreciate your interest in joining our team.

Your skills and passion are valuable to us. Our team will carefully review your application and get back to you within 3-5 business days with next steps.

In the meantime, feel free to explore our work and mission on our website.
    `,
    partner: `
Thank you for your partnership inquiry! We're grateful for your organization's interest in collaborating with Mary Nyangweso Foundation.

We've received your proposal and will review it carefully. Our partnership team will contact you soon to discuss how we can work together to create meaningful impact.

We look forward to the possibility of partnership!
    `,
    spread: `
Thank you so much for offering to help us spread awareness! Your support means the world to us.

We're excited to work with you to share our mission with your networks. You'll receive additional resources and updates from our team shortly.

Together, we can make a difference!
    `
  };

  return messages[formType] || 'Thank you for contacting us!';
};
