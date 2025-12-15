import React, { useState, useEffect } from "react";
import EnhancedDonation from "./EnhancedDonation";
import Swal from "sweetalert2";

// Environment variables loader - FIXED VALIDATION
const loadFormConfig = (actionKey) => {
  const env = import.meta.env;
  
  if (actionKey === 'volunteer') {
    return {
      url: env.VITE_VOLUNTEER_FORM_URL,
      entries: {
        fullName: env.VITE_VOLUNTEER_FULLNAME_ENTRY,
        email: env.VITE_VOLUNTEER_EMAIL_ENTRY,
        phone: env.VITE_VOLUNTEER_PHONE_ENTRY,
        skills: env.VITE_VOLUNTEER_SKILLS_ENTRY,
      },
      fallbackEmail: env.VITE_VOLUNTEER_FALLBACK_EMAIL,
      // FIX: STRONGER VALIDATION - Check ALL expected entries
      isConfigured: !!env.VITE_VOLUNTEER_FORM_URL && 
                   !!env.VITE_VOLUNTEER_FULLNAME_ENTRY && 
                   !!env.VITE_VOLUNTEER_EMAIL_ENTRY && 
                   !!env.VITE_VOLUNTEER_PHONE_ENTRY && 
                   !!env.VITE_VOLUNTEER_SKILLS_ENTRY
    };
  }
  
  if (actionKey === 'partner') {
    return {
      url: env.VITE_PARTNER_FORM_URL,
      entries: {
        organization: env.VITE_PARTNER_ORGANIZATION_ENTRY,
        contactPerson: env.VITE_PARTNER_CONTACTPERSON_ENTRY,
        email: env.VITE_PARTNER_EMAIL_ENTRY,
        proposal: env.VITE_PARTNER_PROPOSAL_ENTRY,
      },
      fallbackEmail: env.VITE_PARTNER_FALLBACK_EMAIL,
      // FIX: STRONGER VALIDATION
      isConfigured: !!env.VITE_PARTNER_FORM_URL && 
                   !!env.VITE_PARTNER_ORGANIZATION_ENTRY && 
                   !!env.VITE_PARTNER_CONTACTPERSON_ENTRY && 
                   !!env.VITE_PARTNER_EMAIL_ENTRY && 
                   !!env.VITE_PARTNER_PROPOSAL_ENTRY
    };
  }
  
  if (actionKey === 'spread') {
    return {
      url: env.VITE_SPREAD_FORM_URL,
      entries: {
        fullName: env.VITE_SPREAD_FULLNAME_ENTRY,
        email: env.VITE_SPREAD_EMAIL_ENTRY,
        platforms: env.VITE_SPREAD_PLATFORMS_ENTRY,
      },
      fallbackEmail: env.VITE_SPREAD_FALLBACK_EMAIL,
      // FIX: STRONGER VALIDATION
      isConfigured: !!env.VITE_SPREAD_FORM_URL && 
                   !!env.VITE_SPREAD_FULLNAME_ENTRY && 
                   !!env.VITE_SPREAD_EMAIL_ENTRY && 
                   !!env.VITE_SPREAD_PLATFORMS_ENTRY
    };
  }
  
  return {
    url: '',
    entries: {},
    fallbackEmail: '',
    isConfigured: false
  };
};

const GetInvolved = () => {
  const [selectedAction, setSelectedAction] = useState(null);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ All form configuration comes from .env
  const formConfigs = {
    volunteer: loadFormConfig('volunteer'),
    partner: loadFormConfig('partner'),
    spread: loadFormConfig('spread')
  };

  // Action definitions - FIXED: Match Google Forms required fields
  const actions = [
    {
      key: "volunteer",
      title: "Volunteer",
      description: "Join a network of passionate individuals and dedicate your time and skills to meaningful community projects.",
      icon: "i-fa6-solid-hands-helping",
      gradient: "from-green-400 via-green-500 to-green-600",
      // FIX: ALL fields required (to match Google Forms)
      fields: [
        { name: "fullName", label: "Full Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true }, // FIX: Changed to required
        { name: "skills", label: "Skills / Interests", type: "textarea", required: true }, // FIX: Changed to required
      ],
    },
    {
      key: "donate",
      title: "Donate",
      description: "Your financial contributions help fund education, healthcare, and empowerment programs for vulnerable children and women.",
      icon: "i-fa6-solid-heart",
      gradient: "from-pink-400 via-pink-500 to-pink-600",
    },
    {
      key: "partner",
      title: "Partner With Us",
      description: "Collaborate as a corporate sponsor, NGO, or institutional partner to maximize impact and bring sustainable change.",
      icon: "i-fa6-solid-handshake",
      gradient: "from-blue-400 via-blue-500 to-blue-600",
      fields: [
        { name: "organization", label: "Organization Name", type: "text", required: true },
        { name: "contactPerson", label: "Contact Person", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "proposal", label: "Proposal / Collaboration Idea", type: "textarea", required: true },
      ],
    },
    {
      key: "spread",
      title: "Spread the Word",
      description: "Share our mission with your network and help us reach more supporters. Your voice is powerful—use it to inspire others.",
      icon: "i-fa6-solid-bullhorn",
      gradient: "from-yellow-400 via-orange-500 to-red-500",
      fields: [
        { name: "fullName", label: "Your Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { 
          name: "platforms", 
          label: "Preferred Platforms", 
          type: "checkboxes", 
          options: ["Facebook", "Instagram", "Twitter", "WhatsApp/Telegram", "Email"], 
          required: true // FIX: Changed to required
        },
      ],
    },
  ];

  const closeModal = () => {
    setSelectedAction(null);
    setFormData({});
    setIsSubmitting(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAction || selectedAction.key === "donate") return;

    const config = formConfigs[selectedAction.key];
    
    // Check if form is configured (with stronger validation)
    if (!config.isConfigured) {
      console.error(`❌ Form not fully configured:`, config);
      Swal.fire({
        icon: "error",
        title: "Form Configuration Error",
        html: `
          <p>This form is missing required configuration.</p>
          <p class="mt-2 text-sm">Please check that ALL environment variables are set:</p>
          <ul class="text-left text-sm mt-2 pl-4">
            ${Object.entries(config.entries).map(([key, value]) => 
              `<li>${key}: ${value ? '✅' : '❌ Missing'}</li>`
            ).join('')}
          </ul>
          ${config.fallbackEmail ? 
            `<p class="mt-3">For now, please email: <strong>${config.fallbackEmail}</strong></p>` : 
            '<p class="mt-3">Please contact the website administrator.</p>'
          }
        `,
        confirmButtonColor: "#d33",
        width: 600,
      });
      return;
    }

    // VALIDATION - FIXED: Include checkbox validation
    const requiredFields = selectedAction.fields?.filter(field => field.required) || [];
    const errors = [];

    for (let field of requiredFields) {
      const value = formData[field.name];
      
      // Check if field exists and is not empty
      if (!value || value.toString().trim() === "") {
        errors.push(`${field.label} is required`);
      }
      
      // FIX: Special validation for checkboxes
      if (field.type === "checkboxes" && Array.isArray(value) && value.length === 0) {
        errors.push(`${field.label} - please select at least one option`);
      }
      
      // Email validation
      if (field.name === "email" && value && !validateEmail(value)) {
        errors.push("Please enter a valid email address");
      }
    }

    if (errors.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Please fix the following:",
        html: `
          <div class="text-left">
            <p class="mb-2">The following fields need attention:</p>
            <ul class="pl-5 space-y-1">
              ${errors.map(err => `<li class="text-red-600">• ${err}</li>`).join('')}
            </ul>
          </div>
        `,
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    // Show loading
    Swal.fire({
      title: 'Submitting...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    try {
      // Prepare URLSearchParams
      const params = new URLSearchParams();
      
      // Log what we're sending
      console.log(`📤 Preparing submission for ${selectedAction.key}:`);
      
      // Add all form data
      for (let fieldName in formData) {
        const entryId = config.entries[fieldName];
        const value = formData[fieldName];
        
        if (entryId && value && value.toString().trim() !== "") {
          if (Array.isArray(value)) {
            // For checkboxes, add each value separately
            value.forEach(v => {
              params.append(entryId, v);
              console.log(`  ✓ ${fieldName}: ${entryId} = "${v}"`);
            });
          } else {
            params.append(entryId, value);
            console.log(`  ✓ ${fieldName}: ${entryId} = "${value}"`);
          }
        } else {
          console.log(`  ✗ ${fieldName}: No value or missing entry ID`);
        }
      }

      // Log final submission URL for debugging
      console.log('🔗 Submission URL:', config.url);
      console.log('📦 Total params:', params.toString());

      // Submit to Google Forms
      await fetch(config.url, {
        method: 'POST',
        body: params,
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      // Close loading
      Swal.close();

      // Show success message with instructions
      const successMessages = {
        volunteer: {
          icon: "success",
          title: "Volunteer Application Submitted! 💚",
          text: "Thank you for your interest in volunteering. We'll contact you within 48 hours.",
          confirmButtonColor: "#16a34a",
          footer: '<a href="https://docs.google.com/forms/d/1FAIpQLSe1ADx6okBzm4OgcD_qVwcG4fzl_NDyx6mq2QDapxkUhdjP5g/edit#responses" target="_blank" style="color: #16a34a; text-decoration: underline; font-size: 0.9rem;">View Responses</a>'
        },
        partner: {
          icon: "success",
          title: "Partnership Inquiry Sent! 🤝",
          text: "Thank you for your partnership proposal. We'll review it and get back to you soon.",
          confirmButtonColor: "#2563eb",
          footer: '<a href="https://docs.google.com/forms/d/1FAIpQLSf_6pZZWyX10JiTO-p9c2v8PfHbB48m0BF6gxYIBq6O55pWjA/edit#responses" target="_blank" style="color: #2563eb; text-decoration: underline; font-size: 0.9rem;">View Responses</a>'
        },
        spread: {
          icon: "success",
          title: "Spread the Word Request Submitted! 📢",
          text: "Thank you for helping us spread awareness! We'll send you sharing resources within 24 hours.",
          confirmButtonColor: "#f59e0b",
          footer: '<a href="https://docs.google.com/forms/d/1FAIpQLSex7n6FEQrc2_E6C5Ft0JYMxxdjqmhAOBqEDI4Bsiq3KCZ98A/edit#responses" target="_blank" style="color: #f59e0b; text-decoration: underline; font-size: 0.9rem;">View Responses</a>'
        },
      };

      await Swal.fire(successMessages[selectedAction.key]);

      // Close modal
      closeModal();

      // Open response page in background (optional)
      setTimeout(() => {
        const responseUrls = {
          volunteer: 'https://docs.google.com/forms/d/1FAIpQLSe1ADx6okBzm4OgcD_qVwcG4fzl_NDyx6mq2QDapxkUhdjP5g/edit#responses',
          partner: 'https://docs.google.com/forms/d/1FAIpQLSf_6pZZWyX10JiTO-p9c2v8PfHbB48m0BF6gxYIBq6O55pWjA/edit#responses',
          spread: 'https://docs.google.com/forms/d/1FAIpQLSex7n6FEQrc2_E6C5Ft0JYMxxdjqmhAOBqEDI4Bsiq3KCZ98A/edit#responses'
        };
        window.open(responseUrls[selectedAction.key], '_blank');
      }, 1000);

    } catch (error) {
      console.error('❌ Submission error:', error);
      Swal.fire({
        icon: "error",
        title: "Submission Error",
        html: `
          <p>We couldn't submit your form automatically.</p>
          <p class="mt-2">Please email your details to:</p>
          <p class="font-bold text-lg">${config.fallbackEmail}</p>
          <div class="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded text-sm">
            <p><strong>Your information:</strong></p>
            <pre class="mt-2 whitespace-pre-wrap text-xs">${JSON.stringify(formData, null, 2)}</pre>
          </div>
        `,
        confirmButtonColor: "#d33",
        width: 700,
      });
    }
  };

  // Email validation
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Reset form when action changes
  useEffect(() => {
    setFormData({});
  }, [selectedAction]);

  // Log configuration status with detailed info
  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log("📋 FORM CONFIGURATION STATUS:");
      Object.entries(formConfigs).forEach(([key, config]) => {
        console.log(`${key.toUpperCase()}:`, {
          configured: config.isConfigured ? '✅' : '❌',
          url: config.url ? '✅' : '❌',
          entries: Object.entries(config.entries).map(([k, v]) => 
            `${k}: ${v ? '✅' : '❌'}`
          )
        });
      });
    }
  }, [formConfigs]);

  return (
    <section id="get-involved" className="relative py-20 lg:py-28 bg-white dark:bg-gray-900">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white">
            Get Involved
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Your support drives our mission forward. Choose how you want to make a difference and join us in transforming lives.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {actions.map((action) => (
            <div
              key={action.key}
              onClick={() => setSelectedAction(action)}
              className="group relative bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 cursor-pointer"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${action.gradient}`}></div>
              
              {/* Configuration status badge - More visible */}
              {action.key !== 'donate' && formConfigs[action.key] && !formConfigs[action.key].isConfigured && (
                <div className="absolute top-3 right-3 bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                  ⚠️ Setup Required
                </div>
              )}
              
              {/* Success badge for configured forms */}
              {action.key !== 'donate' && formConfigs[action.key] && formConfigs[action.key].isConfigured && (
                <div className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                  {/* ✅ Ready */}
                </div>
              )}
              
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-white/10 to-white/5 rounded-xl mb-6">
                  <i className={`${action.icon} text-2xl text-primary`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {action.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 flex-grow mb-6">
                  {action.description}
                </p>
                <span className="text-primary font-semibold text-sm group-hover:underline">
                  Click to Get Started →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal - Keep your enhanced styling */}
      {selectedAction && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full p-6 relative overflow-y-auto max-h-[90vh]">
            {/* Configuration Warning - Enhanced */}
            {selectedAction.key !== 'donate' && formConfigs[selectedAction.key] && !formConfigs[selectedAction.key].isConfigured && (
              <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200 dark:border-red-700 rounded-xl">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    <i className="i-fa6-solid-triangle-exclamation text-red-500 text-lg"></i>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-bold text-red-800 dark:text-red-300">Form Not Configured</h4>
                    <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                      This form cannot be submitted online. Missing environment variables.
                    </p>
                    <p className="text-sm font-medium text-red-800 dark:text-red-300 mt-2">
                      Please email: {formConfigs[selectedAction.key].fallbackEmail}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 h-10 w-10 flex items-center justify-center rounded-full bg-white/90 dark:bg-gray-700/90 text-gray-800 dark:text-gray-200 shadow-lg backdrop-blur-sm hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
              aria-label="Close"
              disabled={isSubmitting}
            >
              <span className="text-2xl leading-none font-bold">×</span>
            </button>

            {selectedAction.key === "donate" ? (
              <EnhancedDonation />
            ) : (
              <>
                {/* Form Header */}
                <div className="mb-8">
                  <div className="flex items-center mb-3">
                    <div className={`w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br ${selectedAction.gradient} mr-3`}>
                      <i className={`${selectedAction.icon} text-white text-lg`}></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedAction.title} Form
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        All fields are required to submit successfully
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form Container - Keep your enhanced styling */}
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {selectedAction.fields?.map((field) => (
                        <div 
                          key={field.name} 
                          className={field.type === "textarea" || field.type === "checkboxes" ? "md:col-span-2" : ""}
                        >
                          <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2 tracking-wide">
                            {field.label} 
                            <span className="text-red-500 ml-1">*</span>
                          </label>
                          
                          {field.type === "textarea" ? (
                            <div className="relative">
                              <textarea
                                name={field.name}
                                required={field.required}
                                value={formData[field.name] || ""}
                                onChange={(e) =>
                                  setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                                }
                                className="w-full px-4 py-3.5 border border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-none"
                                rows="4"
                                disabled={isSubmitting}
                                placeholder={`Enter ${field.label.toLowerCase()}...`}
                              />
                            </div>
                          ) : field.type === "checkboxes" ? (
                            <div className="space-y-3">
                              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                {field.options.map((option) => (
                                  <label 
                                    key={option} 
                                    className="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer group"
                                  >
                                    <div className="relative">
                                      <input
                                        type="checkbox"
                                        value={option}
                                        checked={formData[field.name]?.includes(option) || false}
                                        onChange={(e) => {
                                          const value = e.target.value;
                                          setFormData((prev) => ({
                                            ...prev,
                                            [field.name]: prev[field.name]
                                              ? prev[field.name].includes(value)
                                                ? prev[field.name].filter((p) => p !== value)
                                                : [...prev[field.name], value]
                                              : [value],
                                          }));
                                        }}
                                        className="sr-only peer"
                                        disabled={isSubmitting}
                                        required={field.required}
                                      />
                                      <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-md peer-checked:border-primary peer-checked:bg-primary peer-checked:border-4 transition-all duration-200 group-hover:border-gray-400 dark:group-hover:border-gray-500"></div>
                                    </div>
                                    <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">{option}</span>
                                  </label>
                                ))}
                              </div>
                              <p className="text-xs text-red-500 dark:text-red-400 font-medium">
                                <i className="i-fa6-solid-circle-info mr-1"></i>
                                Required: Select at least one option
                              </p>
                            </div>
                          ) : (
                            <div className="relative">
                              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                {field.type === "email" && <i className="i-fa6-solid-envelope"></i>}
                                {field.type === "tel" && <i className="i-fa6-solid-phone"></i>}
                                {field.type === "text" && <i className="i-fa6-solid-user"></i>}
                              </div>
                              <input
                                type={field.type}
                                name={field.name}
                                required={field.required}
                                value={formData[field.name] || ""}
                                onChange={(e) =>
                                  setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                                }
                                className="w-full pl-12 pr-4 py-3.5 border border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                disabled={isSubmitting}
                                placeholder={`Enter ${field.label.toLowerCase()}...`}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Form Footer */}
                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button
                          type="button"
                          onClick={closeModal}
                          className="flex-1 px-6 py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          disabled={isSubmitting}
                        >
                          <i className="i-fa6-solid-xmark"></i>
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex-1 px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
                          disabled={isSubmitting || (selectedAction.key !== 'donate' && !formConfigs[selectedAction.key]?.isConfigured)}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                              <span className="ml-2">Submitting...</span>
                            </>
                          ) : (
                            <>
                              <i className="i-fa6-solid-paper-plane"></i>
                              <span>Submit Form</span>
                            </>
                          )}
                        </button>
                      </div>
                      
                      {/* Form Note - Updated */}
                      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg">
                        <p className="text-xs text-blue-800 dark:text-blue-300 flex items-start">
                          <i className="i-fa6-solid-circle-info mr-2 mt-0.5 flex-shrink-0"></i>
                          All fields marked with * are required. Your submission will be recorded in Google Sheets.
                        </p>
                      </div>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default GetInvolved;