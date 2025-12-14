import { useState, useEffect } from 'react';

// PRODUCTION SECURITY CONFIGURATION
const PRODUCTION_CONFIG = {
  // Use environment variable or fallback - CHANGE IN PRODUCTION!
  SECRET_SALT: process.env.REACT_APP_AUTH_SALT || 'ngo-production-' + new Date().getFullYear() + '-change-this-completely-' + Math.random().toString(36).substr(2),
  
  // Security settings
  SESSION_TIMEOUT: 2 * 60 * 60 * 1000, // 2 hours
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_TIME: 30 * 60 * 1000, // 30 minutes
  
  // Storage keys with versioning
  ADMIN_STORAGE_KEY: 'ngo_admins_v4_prod_' + (process.env.REACT_APP_ENV || 'prod'),
  CURRENT_ADMIN_KEY: 'current_admin_v4_prod_' + (process.env.REACT_APP_ENV || 'prod'),
  LOGIN_ATTEMPTS_KEY: 'login_attempts_v3',
  
  // Password requirements
  MIN_PASSWORD_LENGTH: 12,
  REQUIRE_COMPLEXITY: true,
  
  // Force password change every 90 days
  PASSWORD_EXPIRY_DAYS: 90
};

// Simple hash function (no external dependencies)
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  // Add salt and hash again
  const salted = hash + PRODUCTION_CONFIG.SECRET_SALT;
  let finalHash = 0;
  for (let i = 0; i < salted.length; i++) {
    finalHash = ((finalHash << 5) - finalHash) + salted.charCodeAt(i);
    finalHash = finalHash & finalHash;
  }
  return Math.abs(finalHash).toString(36) + str.length.toString(36);
};

// Enhanced hash with multiple iterations
const hashPassword = (password) => {
  // Multiple iterations for basic security
  let hash = simpleHash(password);
  for (let i = 0; i < 1000; i++) {
    hash = simpleHash(hash + i);
  }
  return hash;
};

// GENERATE SECURE RANDOM CREDENTIALS FOR PRODUCTION
const generateSecureCredentials = () => {
  // If environment variables are set, use them
  if (process.env.REACT_APP_ADMIN_USER && process.env.REACT_APP_ADMIN_PASS) {
    return {
      username: process.env.REACT_APP_ADMIN_USER,
      password: process.env.REACT_APP_ADMIN_PASS,
      source: 'env'
    };
  }
  
  // Generate random credentials for production
  const generateRandomString = (length, includeSpecial = false) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const allChars = includeSpecial ? chars + specialChars : chars;
    
    let result = '';
    for (let i = 0; i < length; i++) {
      result += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }
    return result;
  };

  const username = 'admin_' + generateRandomString(8);
  const password = generateRandomString(4, true) + 
                   generateRandomString(4).toUpperCase() + 
                   generateRandomString(2) + 
                   '!@$' + 
                   generateRandomString(2);

  // Log warning in console (only in development)
  if (process.env.NODE_ENV !== 'production') {
    console.warn('⚠️ SECURITY WARNING ⚠️');
    console.warn('Generated temporary credentials for development:');
    console.warn(`Username: ${username}`);
    console.warn(`Password: ${password}`);
    console.warn('⚠️ For production, set REACT_APP_ADMIN_USER and REACT_APP_ADMIN_PASS environment variables');
    console.warn('⚠️ Change password immediately after first login');
  }

  return {
    username,
    password,
    source: 'generated'
  };
};

// Generate initial admin with hashed password
const getDefaultAdmin = () => {
  // Check if we're in production and warn about default credentials
  if (process.env.NODE_ENV === 'production' && 
      (!process.env.REACT_APP_ADMIN_USER || !process.env.REACT_APP_ADMIN_PASS)) {
    console.error(`
      🚨 PRODUCTION SECURITY ALERT 🚨
      ===============================
      You are using generated default credentials in production!
      
      SECURITY RISKS:
      1. Generated credentials are visible in console
      2. No environment variable protection
      3. Vulnerable to brute force attacks
      
      IMMEDIATE ACTION REQUIRED:
      1. Set environment variables in Vercel:
         REACT_APP_ADMIN_USER=your_secure_username
         REACT_APP_ADMIN_PASS=YourSecurePass123!@#
         REACT_APP_AUTH_SALT=your-random-salt-here
         
      2. Login and change password immediately
      3. Remove console logs after deployment
      
      Generated temporary credentials (CHANGE THESE):
    `);
  }

  const credentials = generateSecureCredentials();
  const hashedPassword = hashPassword(credentials.password);
  
  return {
    username: credentials.username,
    passwordHash: hashedPassword,
    role: 'super_admin',
    createdAt: new Date().toISOString(),
    lastPasswordChange: new Date().toISOString(),
    requiresPasswordChange: true, // FORCE password change on first login
    isDefault: true,
    isTemporary: credentials.source === 'generated'
  };
};

// Password validation
const validatePasswordStrength = (password) => {
  const errors = [];
  const config = PRODUCTION_CONFIG;
  
  if (password.length < config.MIN_PASSWORD_LENGTH) {
    errors.push(`Password must be at least ${config.MIN_PASSWORD_LENGTH} characters`);
  }
  
  if (config.REQUIRE_COMPLEXITY) {
    if (!/[A-Z]/.test(password)) errors.push('Must contain uppercase letter');
    if (!/[a-z]/.test(password)) errors.push('Must contain lowercase letter');
    if (!/[0-9]/.test(password)) errors.push('Must contain number');
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Must contain special character');
    }
    // Check for common patterns
    if (/(.)\1{2,}/.test(password)) errors.push('No repeated characters (aaa, 111)');
    if (/12345|qwert|asdfg|zxcvb/.test(password.toLowerCase())) {
      errors.push('No sequential keyboard patterns');
    }
    
    // Check if password contains username (if available)
    const currentUser = JSON.parse(localStorage.getItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY) || '{}');
    if (currentUser.username && password.toLowerCase().includes(currentUser.username.toLowerCase())) {
      errors.push('Password cannot contain your username');
    }
  }
  
  // Check against common passwords (expanded list)
  const commonPasswords = [
    'password', '123456', 'qwerty', 'admin', 'welcome', 'letmein',
    'monkey', 'password1', 'abc123', 'trustno1', 'dragon', 'baseball',
    'football', 'master', 'hello', 'secret', 'login', 'passw0rd'
  ];
  
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push('Password is too common and easily guessable');
  }
  
  // Check for incremental patterns
  if (/^(?=.*[0-9])[0-9]+$/.test(password) && password.length <= 6) {
    errors.push('Password appears to be a simple numeric sequence');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    score: Math.max(0, 100 - (errors.length * 15))
  };
};

// Login attempt tracking
const checkLoginAttempts = (username) => {
  const key = `${PRODUCTION_CONFIG.LOGIN_ATTEMPTS_KEY}_${username}`;
  const attemptsData = localStorage.getItem(key);
  const config = PRODUCTION_CONFIG;
  
  if (!attemptsData) {
    return { 
      canAttempt: true, 
      remainingAttempts: config.MAX_LOGIN_ATTEMPTS,
      lockoutEnd: null 
    };
  }
  
  const { count, timestamp } = JSON.parse(attemptsData);
  const now = Date.now();
  
  // Reset if lockout period passed
  if (now - timestamp > config.LOCKOUT_TIME) {
    localStorage.removeItem(key);
    return { 
      canAttempt: true, 
      remainingAttempts: config.MAX_LOGIN_ATTEMPTS,
      lockoutEnd: null 
    };
  }
  
  if (count >= config.MAX_LOGIN_ATTEMPTS) {
    const lockoutEnd = new Date(timestamp + config.LOCKOUT_TIME);
    return { 
      canAttempt: false, 
      remainingAttempts: 0,
      lockoutEnd
    };
  }
  
  return { 
    canAttempt: true, 
    remainingAttempts: config.MAX_LOGIN_ATTEMPTS - count,
    lockoutEnd: null 
  };
};

const recordFailedAttempt = (username) => {
  const key = `${PRODUCTION_CONFIG.LOGIN_ATTEMPTS_KEY}_${username}`;
  const attemptsData = localStorage.getItem(key);
  const now = Date.now();
  
  if (!attemptsData) {
    localStorage.setItem(key, JSON.stringify({
      count: 1,
      timestamp: now
    }));
  } else {
    const data = JSON.parse(attemptsData);
    data.count += 1;
    data.timestamp = now;
    localStorage.setItem(key, JSON.stringify(data));
  }
};

const clearLoginAttempts = (username) => {
  const key = `${PRODUCTION_CONFIG.LOGIN_ATTEMPTS_KEY}_${username}`;
  localStorage.removeItem(key);
};

// Check if password expired
const isPasswordExpired = (lastChangeDate) => {
  if (!lastChangeDate) return true;
  
  const lastChange = new Date(lastChangeDate);
  const expiryDate = new Date(lastChange);
  expiryDate.setDate(expiryDate.getDate() + PRODUCTION_CONFIG.PASSWORD_EXPIRY_DAYS);
  return new Date() > expiryDate;
};

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Track user activity
  useEffect(() => {
    if (!isAuthenticated) return;

    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll'];
    
    const updateActivity = () => {
      setLastActivity(Date.now());
      // Update session expiry
      const expiryTime = Date.now() + PRODUCTION_CONFIG.SESSION_TIMEOUT;
      localStorage.setItem('session_expiry', expiryTime.toString());
    };

    activityEvents.forEach(event => {
      window.addEventListener(event, updateActivity);
    });

    // Check session every minute
    const sessionCheck = setInterval(() => {
      const expiryTime = localStorage.getItem('session_expiry');
      const idleTime = Date.now() - lastActivity;
      
      if (!expiryTime || Date.now() > parseInt(expiryTime) || idleTime > PRODUCTION_CONFIG.SESSION_TIMEOUT) {
        logout();
      }
    }, 60000);

    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, updateActivity);
      });
      clearInterval(sessionCheck);
    };
  }, [isAuthenticated, lastActivity]);

  useEffect(() => {
    const initializeAuth = () => {
      try {
        // Load admins
        const storedAdmins = localStorage.getItem(PRODUCTION_CONFIG.ADMIN_STORAGE_KEY);
        
        if (storedAdmins) {
          const parsedAdmins = JSON.parse(storedAdmins);
          setAdmins(parsedAdmins);
        } else {
          // Initialize with default admin
          const defaultAdmin = getDefaultAdmin();
          setAdmins([defaultAdmin]);
          localStorage.setItem(PRODUCTION_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify([defaultAdmin]));
          
          // Show credentials warning in development
          if (process.env.NODE_ENV !== 'production') {
            console.warn('New admin account created with default credentials');
          }
        }

        // Check session
        const sessionExpiry = localStorage.getItem('session_expiry');
        const storedUser = localStorage.getItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY);
        
        if (storedUser && sessionExpiry && Date.now() < parseInt(sessionExpiry)) {
          const user = JSON.parse(storedUser);
          
          // Verify user exists and password hasn't expired
          const adminRecord = admins.find(a => a.username === user.username);
          if (adminRecord && !isPasswordExpired(adminRecord.lastPasswordChange)) {
            setCurrentUser(user);
            setIsAuthenticated(true);
            setLastActivity(Date.now());
          } else {
            // Session invalid or password expired
            localStorage.removeItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY);
            localStorage.removeItem('session_expiry');
            if (adminRecord?.isTemporary) {
              console.warn('Temporary credentials expired. Please set environment variables.');
            }
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        // Reset on error
        localStorage.removeItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY);
        localStorage.removeItem('session_expiry');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = (username, password) => {
    // Security checks
    const attemptCheck = checkLoginAttempts(username);
    if (!attemptCheck.canAttempt) {
      const lockoutTime = attemptCheck.lockoutEnd?.toLocaleTimeString() || 'later';
      throw new Error(`Account temporarily locked. Try again after ${lockoutTime}`);
    }

    const admin = admins.find(a => a.username === username);
    if (!admin) {
      recordFailedAttempt(username);
      throw new Error('Invalid username or password');
    }

    const inputHash = hashPassword(password);
    if (admin.passwordHash !== inputHash) {
      recordFailedAttempt(username);
      const { remainingAttempts } = checkLoginAttempts(username);
      const message = remainingAttempts > 0 
        ? `Invalid password. ${remainingAttempts} attempt(s) remaining.`
        : 'Account locked due to too many failed attempts.';
      throw new Error(message);
    }

    // Successful login
    clearLoginAttempts(username);
    
    // Check if password needs changing
    const passwordExpired = isPasswordExpired(admin.lastPasswordChange);
    const needsPasswordChange = admin.requiresPasswordChange || passwordExpired || admin.isTemporary;
    
    // Create user session without sensitive data
    const userSession = {
      username: admin.username,
      role: admin.role,
      lastLogin: new Date().toISOString(),
      needsPasswordChange,
      isTemporary: admin.isTemporary
    };

    setCurrentUser(userSession);
    setIsAuthenticated(true);
    setLastActivity(Date.now());
    
    // Set session expiry
    const expiryTime = Date.now() + PRODUCTION_CONFIG.SESSION_TIMEOUT;
    localStorage.setItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(userSession));
    localStorage.setItem('session_expiry', expiryTime.toString());

    // Show warning if using temporary credentials
    if (admin.isTemporary && process.env.NODE_ENV === 'production') {
      console.error(`
        ⚠️ SECURITY WARNING - TEMPORARY CREDENTIALS ⚠️
        You are using auto-generated credentials in production!
        Set REACT_APP_ADMIN_USER and REACT_APP_ADMIN_PASS environment variables.
      `);
    }

    return {
      success: true,
      needsPasswordChange,
      passwordExpired,
      isTemporary: admin.isTemporary,
      user: userSession
    };
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY);
    localStorage.removeItem('session_expiry');
  };

  const addAdmin = (newAdmin) => {
    // Validation
    if (!newAdmin.password) throw new Error('Password required');
    
    const validation = validatePasswordStrength(newAdmin.password);
    if (!validation.isValid) {
      throw new Error(`Weak password: ${validation.errors.join(', ')}`);
    }

    if (admins.some(a => a.username === newAdmin.username)) {
      throw new Error('Username already exists');
    }

    const adminRecord = {
      username: newAdmin.username,
      passwordHash: hashPassword(newAdmin.password),
      role: newAdmin.role || 'admin',
      createdAt: new Date().toISOString(),
      lastPasswordChange: new Date().toISOString(),
      requiresPasswordChange: false,
      isTemporary: false
    };

    const updatedAdmins = [...admins, adminRecord];
    setAdmins(updatedAdmins);
    localStorage.setItem(PRODUCTION_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    return { success: true, admin: adminRecord };
  };

  const updatePassword = (oldPassword, newPassword) => {
    if (!currentUser) throw new Error('Not logged in');
    
    const admin = admins.find(a => a.username === currentUser.username);
    if (!admin) throw new Error('Admin account not found');
    
    // Verify old password
    if (admin.passwordHash !== hashPassword(oldPassword)) {
      throw new Error('Current password is incorrect');
    }
    
    // Validate new password
    const validation = validatePasswordStrength(newPassword);
    if (!validation.isValid) {
      throw new Error(`New password is weak: ${validation.errors.join(', ')}`);
    }
    
    // Prevent password reuse
    if (hashPassword(newPassword) === admin.passwordHash) {
      throw new Error('New password must be different from current password');
    }
    
    // Update admin record
    const updatedAdmin = {
      ...admin,
      passwordHash: hashPassword(newPassword),
      lastPasswordChange: new Date().toISOString(),
      requiresPasswordChange: false,
      isTemporary: false // No longer temporary after password change
    };
    
    const updatedAdmins = admins.map(a => 
      a.username === currentUser.username ? updatedAdmin : a
    );
    
    setAdmins(updatedAdmins);
    localStorage.setItem(PRODUCTION_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    // Update session
    const updatedSession = {
      ...currentUser,
      needsPasswordChange: false,
      isTemporary: false
    };
    
    setCurrentUser(updatedSession);
    localStorage.setItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(updatedSession));
    
    return { success: true };
  };

  // Force password change (for expired or temporary passwords)
  const forcePasswordChange = (newPassword) => {
    if (!currentUser) throw new Error('Not logged in');
    
    const validation = validatePasswordStrength(newPassword);
    if (!validation.isValid) {
      throw new Error(`New password is weak: ${validation.errors.join(', ')}`);
    }
    
    const updatedAdmins = admins.map(admin => 
      admin.username === currentUser.username ? {
        ...admin,
        passwordHash: hashPassword(newPassword),
        lastPasswordChange: new Date().toISOString(),
        requiresPasswordChange: false,
        isTemporary: false
      } : admin
    );
    
    setAdmins(updatedAdmins);
    localStorage.setItem(PRODUCTION_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    const updatedSession = { 
      ...currentUser, 
      needsPasswordChange: false,
      isTemporary: false
    };
    
    setCurrentUser(updatedSession);
    localStorage.setItem(PRODUCTION_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(updatedSession));
    
    return { success: true };
  };

  // Remove admin (super admin only)
  const removeAdmin = (username) => {
    if (!currentUser || currentUser.role !== 'super_admin') {
      throw new Error('Only super admins can remove other admins');
    }
    
    if (username === currentUser.username) {
      throw new Error('Cannot remove your own account');
    }
    
    const adminToRemove = admins.find(a => a.username === username);
    if (!adminToRemove) throw new Error('Admin not found');
    
    if (adminToRemove.isDefault) {
      throw new Error('Cannot remove the default admin account');
    }
    
    const updatedAdmins = admins.filter(a => a.username !== username);
    setAdmins(updatedAdmins);
    localStorage.setItem(PRODUCTION_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    return { success: true };
  };

  return {
    // State
    isAuthenticated,
    currentUser,
    admins: admins.map(a => ({ 
      username: a.username, 
      role: a.role, 
      createdAt: a.createdAt,
      lastPasswordChange: a.lastPasswordChange
    })), // Never expose hashes or sensitive data
    loading,
    
    // Actions
    login,
    logout,
    addAdmin,
    removeAdmin,
    updatePassword,
    forcePasswordChange,
    
    // Utilities
    validatePasswordStrength,
    checkLoginAttempts: (username) => checkLoginAttempts(username || currentUser?.username),
    isPasswordExpired: (username) => {
      const admin = admins.find(a => a.username === (username || currentUser?.username));
      return admin ? isPasswordExpired(admin.lastPasswordChange) : true;
    },
    
    // Security info
    securityConfig: {
      sessionTimeout: PRODUCTION_CONFIG.SESSION_TIMEOUT,
      maxLoginAttempts: PRODUCTION_CONFIG.MAX_LOGIN_ATTEMPTS,
      lockoutTime: PRODUCTION_CONFIG.LOCKOUT_TIME,
      passwordExpiryDays: PRODUCTION_CONFIG.PASSWORD_EXPIRY_DAYS,
      usingEnvironmentVars: !!(process.env.REACT_APP_ADMIN_USER && process.env.REACT_APP_ADMIN_PASS)
    }
  };
};