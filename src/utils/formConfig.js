// utils/formConfig.js

/**
 * Load Google Form configuration from environment variables
 * @param {string} formType - 'volunteer', 'partner', or 'spread'
 * @returns {Object} Form configuration
 */
export const getFormConfig = (formType) => {
  const prefix = formType.toUpperCase();
  const env = import.meta.env;
  
  const config = {
    url: env[`VITE_${prefix}_FORM_URL`],
    entries: {},
    fallbackEmail: env[`VITE_${prefix}_FALLBACK_EMAIL`],
    isConfigured: false
  };
  
  // Dynamically load all entry IDs for this form type
  const entryFields = [
    'fullName', 'email', 'phone', 'skills',
    'organization', 'contactPerson', 'proposal', 'platforms'
  ];
  
  entryFields.forEach(field => {
    const entryId = env[`VITE_${prefix}_${field.toUpperCase()}_ENTRY`];
    if (entryId) {
      config.entries[field] = entryId;
    }
  });
  
  // Form is considered configured if we have URL and at least email entry
  config.isConfigured = !!config.url && !!config.entries.email;
  
  return config;
};

/**
 * Get all form configurations
 * @returns {Object} All form configurations
 */
export const getAllFormConfigs = () => {
  return {
    volunteer: getFormConfig('volunteer'),
    partner: getFormConfig('partner'),
    spread: getFormConfig('spread')
  };
};

/**
 * Validate form data before submission
 * @param {Object} data - Form data
 * @param {Array} fields - Field definitions
 * @returns {Array} Array of error messages
 */
export const validateFormData = (data, fields) => {
  const errors = [];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  fields?.forEach(field => {
    if (field.required) {
      const value = data[field.name];
      
      if (!value || value.toString().trim() === "") {
        errors.push(`${field.label} is required`);
      }
      
      if (field.name === "email" && value && !emailRegex.test(value)) {
        errors.push("Please enter a valid email address");
      }
    }
  });
  
  return errors;
};