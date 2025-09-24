// Form validation utilities

// Email validation
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// Phone validation (basic)
export const validatePhone = (phone) => {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone);
};

// URL validation
export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Required field validation
export const validateRequired = (value) => {
  return value !== null && value !== undefined && String(value).trim().length > 0;
};

// Min length validation
export const validateMinLength = (value, minLength) => {
  return String(value).length >= minLength;
};

// Max length validation
export const validateMaxLength = (value, maxLength) => {
  return String(value).length <= maxLength;
};

// Number validation
export const validateNumber = (value) => {
  return !isNaN(value) && !isNaN(parseFloat(value));
};

// Date validation
export const validateDate = (date) => {
  return date instanceof Date && !isNaN(date);
};

// Password validation
export const validatePassword = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  
  return {
    isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
    errors: {
      minLength: password.length >= minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar
    }
  };
};

// Credit card validation
export const validateCreditCard = (cardNumber) => {
  const cleaned = cardNumber.replace(/\s/g, '');
  const re = /^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3[0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12})$/;
  return re.test(cleaned);
};

// CVV validation
export const validateCVV = (cvv) => {
  const re = /^[0-9]{3,4}$/;
  return re.test(cvv);
};

// Expiration date validation
export const validateExpirationDate = (month, year) => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  
  const expYear = parseInt(year);
  const expMonth = parseInt(month);
  
  if (expYear < currentYear) return false;
  if (expYear === currentYear && expMonth < currentMonth) return false;
  
  return expMonth >= 1 && expMonth <= 12;
};

// Form validation helper
export const validateForm = (formData, validationRules) => {
  const errors = {};
  let isValid = true;

  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    const value = formData[field];

    if (rules.required && !validateRequired(value)) {
      errors[field] = 'This field is required';
      isValid = false;
    } else if (rules.email && !validateEmail(value)) {
      errors[field] = 'Please enter a valid email address';
      isValid = false;
    } else if (rules.phone && !validatePhone(value)) {
      errors[field] = 'Please enter a valid phone number';
      isValid = false;
    } else if (rules.minLength && !validateMinLength(value, rules.minLength)) {
      errors[field] = `Minimum length is ${rules.minLength} characters`;
      isValid = false;
    } else if (rules.maxLength && !validateMaxLength(value, rules.maxLength)) {
      errors[field] = `Maximum length is ${rules.maxLength} characters`;
      isValid = false;
    } else if (rules.number && !validateNumber(value)) {
      errors[field] = 'Please enter a valid number';
      isValid = false;
    } else if (rules.date && !validateDate(new Date(value))) {
      errors[field] = 'Please enter a valid date';
      isValid = false;
    }
  });

  return { isValid, errors };
};
