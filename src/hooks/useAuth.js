import { useState, useEffect } from 'react';

// HARDCODED CONFIGURATION - Works everywhere
const getAuthConfig = () => {
  // Always use these hardcoded values for initial admin
  const HARDCODED_USERNAME = 'admin';
  const HARDCODED_PASSWORD = 'REMOVED';
  const HARDCODED_SALT = 'ngo-universal-salt-2024-do-not-change';
  
  // Still check if we're in production for other settings
  const isProduction = import.meta.env.PROD;
  
  console.log('🔧 Auth System Initialized:', {
    mode: isProduction ? 'Production' : 'Development',
    hardcodedCredentials: true,
    username: HARDCODED_USERNAME,
    passwordLength: HARDCODED_PASSWORD.length,
    environment: import.meta.env.MODE
  });
  
  return {
    // ALWAYS use hardcoded salt - ensures same hash everywhere
    SECRET_SALT: HARDCODED_SALT,
    
    // ALWAYS use hardcoded credentials for initial admin
    ADMIN_USERNAME: HARDCODED_USERNAME,
    ADMIN_PASSWORD: HARDCODED_PASSWORD,
    
    // Security settings
    SESSION_TIMEOUT: 2 * 60 * 60 * 1000, // 2 hours
    MAX_LOGIN_ATTEMPTS: 5,
    LOCKOUT_TIME: 30 * 60 * 1000, // 30 minutes
    
    // Storage keys - add 'hardcoded' to differentiate
    ADMIN_STORAGE_KEY: 'ngo_admins_v5_hardcoded_' + (isProduction ? 'prod' : 'dev'),
    CURRENT_ADMIN_KEY: 'current_admin_v5_hardcoded_' + (isProduction ? 'prod' : 'dev'),
    LOGIN_ATTEMPTS_KEY: 'login_attempts_v4',
    
    // Password requirements
    MIN_PASSWORD_LENGTH: 12,
    REQUIRE_COMPLEXITY: true,
    
    // Force password change every 90 days
    PASSWORD_EXPIRY_DAYS: 90,
    
    // Environment flags
    IS_PRODUCTION: isProduction,
    USING_HARDCODED: true
  };
};

// Initialize config
const AUTH_CONFIG = getAuthConfig();

// Simple hash function (no external dependencies)
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  // Add salt and hash again
  const salted = hash + AUTH_CONFIG.SECRET_SALT;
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

// Generate initial admin with hardcoded credentials
const getDefaultAdmin = () => {
  const { ADMIN_USERNAME, ADMIN_PASSWORD, IS_PRODUCTION } = AUTH_CONFIG;
  
  console.log('🔐 Creating DEFAULT admin account:', {
    username: ADMIN_USERNAME,
    environment: IS_PRODUCTION ? 'Production' : 'Development',
    warning: 'FIRST LOGIN REQUIRES PASSWORD CHANGE'
  });
  
  const hashedPassword = hashPassword(ADMIN_PASSWORD);
  
  // Show warning about hardcoded credentials
  if (IS_PRODUCTION) {
    console.warn(`
      ⚠️ PRODUCTION SECURITY NOTICE ⚠️
      Using hardcoded default credentials in production.
      After first login, you MUST change the password!
      
      Default credentials:
      Username: ${ADMIN_USERNAME}
      Password: ${ADMIN_PASSWORD}
    `);
  }
  
  return {
    username: ADMIN_USERNAME,
    passwordHash: hashedPassword,
    role: 'super_admin',
    createdAt: new Date().toISOString(),
    lastPasswordChange: new Date().toISOString(),
    requiresPasswordChange: true, // ALWAYS require password change on first login
    isDefault: true,
    isTemporary: false // Not temporary, but requires immediate change
  };
};

// Password validation
const validatePasswordStrength = (password) => {
  const errors = [];
  
  if (password.length < AUTH_CONFIG.MIN_PASSWORD_LENGTH) {
    errors.push(`Password must be at least ${AUTH_CONFIG.MIN_PASSWORD_LENGTH} characters`);
  }
  
  if (AUTH_CONFIG.REQUIRE_COMPLEXITY) {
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
    const currentUser = JSON.parse(localStorage.getItem(AUTH_CONFIG.CURRENT_ADMIN_KEY) || '{}');
    if (currentUser.username && password.toLowerCase().includes(currentUser.username.toLowerCase())) {
      errors.push('Password cannot contain your username');
    }
  }
  
  // Check against common passwords (expanded list)
  const commonPasswords = [
    'password', '123456', 'qwerty', 'admin', 'welcome', 'letmein',
    'monkey', 'password1', 'abc123', 'trustno1', 'dragon', 'baseball',
    'football', 'master', 'hello', 'secret', 'login', 'passw0rd',
    'REMOVED' // Prevent using the default password
  ];
  
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push('Password is too common and easily guessable');
  }
  
  // Check for incremental patterns
  if (/^(?=.*[0-9])[0-9]+$/.test(password) && password.length <= 6) {
    errors.push('Password appears to be a simple numeric sequence');
  }
  
  // Prevent using the hardcoded default password
  if (password === 'REMOVED') {
    errors.push('Cannot use the default password');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    score: Math.max(0, 100 - (errors.length * 15))
  };
};

// Login attempt tracking
const checkLoginAttempts = (username) => {
  const key = `${AUTH_CONFIG.LOGIN_ATTEMPTS_KEY}_${username}`;
  const attemptsData = localStorage.getItem(key);
  
  if (!attemptsData) {
    return { 
      canAttempt: true, 
      remainingAttempts: AUTH_CONFIG.MAX_LOGIN_ATTEMPTS,
      lockoutEnd: null 
    };
  }
  
  const { count, timestamp } = JSON.parse(attemptsData);
  const now = Date.now();
  
  // Reset if lockout period passed
  if (now - timestamp > AUTH_CONFIG.LOCKOUT_TIME) {
    localStorage.removeItem(key);
    return { 
      canAttempt: true, 
      remainingAttempts: AUTH_CONFIG.MAX_LOGIN_ATTEMPTS,
      lockoutEnd: null 
    };
  }
  
  if (count >= AUTH_CONFIG.MAX_LOGIN_ATTEMPTS) {
    const lockoutEnd = new Date(timestamp + AUTH_CONFIG.LOCKOUT_TIME);
    return { 
      canAttempt: false, 
      remainingAttempts: 0,
      lockoutEnd
    };
  }
  
  return { 
    canAttempt: true, 
    remainingAttempts: AUTH_CONFIG.MAX_LOGIN_ATTEMPTS - count,
    lockoutEnd: null 
  };
};

const recordFailedAttempt = (username) => {
  const key = `${AUTH_CONFIG.LOGIN_ATTEMPTS_KEY}_${username}`;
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
  const key = `${AUTH_CONFIG.LOGIN_ATTEMPTS_KEY}_${username}`;
  localStorage.removeItem(key);
};

// Check if password expired
const isPasswordExpired = (lastChangeDate) => {
  if (!lastChangeDate) return true;
  
  const lastChange = new Date(lastChangeDate);
  const expiryDate = new Date(lastChange);
  expiryDate.setDate(expiryDate.getDate() + AUTH_CONFIG.PASSWORD_EXPIRY_DAYS);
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
      const expiryTime = Date.now() + AUTH_CONFIG.SESSION_TIMEOUT;
      localStorage.setItem('session_expiry', expiryTime.toString());
    };

    activityEvents.forEach(event => {
      window.addEventListener(event, updateActivity);
    });

    // Check session every minute
    const sessionCheck = setInterval(() => {
      const expiryTime = localStorage.getItem('session_expiry');
      const idleTime = Date.now() - lastActivity;
      
      if (!expiryTime || Date.now() > parseInt(expiryTime) || idleTime > AUTH_CONFIG.SESSION_TIMEOUT) {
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
        const storedAdmins = localStorage.getItem(AUTH_CONFIG.ADMIN_STORAGE_KEY);
        
        if (storedAdmins) {
          const parsedAdmins = JSON.parse(storedAdmins);
          setAdmins(parsedAdmins);
          console.log('📊 Loaded existing admins:', parsedAdmins.length);
        } else {
          // Initialize with default admin
          const defaultAdmin = getDefaultAdmin();
          setAdmins([defaultAdmin]);
          localStorage.setItem(AUTH_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify([defaultAdmin]));
          
          console.log('✅ Created new default admin account');
        }

        // Check session
        const sessionExpiry = localStorage.getItem('session_expiry');
        const storedUser = localStorage.getItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
        
        if (storedUser && sessionExpiry && Date.now() < parseInt(sessionExpiry)) {
          const user = JSON.parse(storedUser);
          
          // Verify user exists and password hasn't expired
          const adminRecord = admins.find(a => a.username === user.username);
          if (adminRecord && !isPasswordExpired(adminRecord.lastPasswordChange)) {
            setCurrentUser(user);
            setIsAuthenticated(true);
            setLastActivity(Date.now());
            console.log('🔓 Auto-login successful for:', user.username);
          } else {
            // Session invalid or password expired
            localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
            localStorage.removeItem('session_expiry');
            console.log('🔐 Session expired or password needs change');
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        // Reset on error
        localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
        localStorage.removeItem('session_expiry');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = (username, password) => {
    console.log('🔑 Login attempt for:', username);
    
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
    const isDefaultPassword = (password === 'REMOVED');
    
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
    const needsPasswordChange = admin.requiresPasswordChange || passwordExpired || isDefaultPassword;
    
    // Create user session without sensitive data
    const userSession = {
      username: admin.username,
      role: admin.role,
      lastLogin: new Date().toISOString(),
      needsPasswordChange,
      isDefaultPassword: isDefaultPassword
    };

    setCurrentUser(userSession);
    setIsAuthenticated(true);
    setLastActivity(Date.now());
    
    // Set session expiry
    const expiryTime = Date.now() + AUTH_CONFIG.SESSION_TIMEOUT;
    localStorage.setItem(AUTH_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(userSession));
    localStorage.setItem('session_expiry', expiryTime.toString());

    // Show warning if using default password
    if (isDefaultPassword && AUTH_CONFIG.IS_PRODUCTION) {
      console.error(`
        ⚠️ SECURITY WARNING - DEFAULT PASSWORD ⚠️
        You are using the default hardcoded password in production!
        You MUST change your password immediately for security.
      `);
    }

    return {
      success: true,
      needsPasswordChange,
      passwordExpired,
      isDefaultPassword,
      user: userSession
    };
  };

  const logout = () => {
    console.log('👋 Logging out:', currentUser?.username);
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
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
      isDefault: false
    };

    const updatedAdmins = [...admins, adminRecord];
    setAdmins(updatedAdmins);
    localStorage.setItem(AUTH_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    console.log('✅ Added new admin:', newAdmin.username);
    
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
    
    // Prevent using default password
    if (newPassword === 'REMOVED') {
      throw new Error('Cannot use the default password');
    }
    
    // Update admin record
    const updatedAdmin = {
      ...admin,
      passwordHash: hashPassword(newPassword),
      lastPasswordChange: new Date().toISOString(),
      requiresPasswordChange: false,
      isDefault: admin.isDefault ? false : admin.isDefault // Remove default flag if it was default
    };
    
    const updatedAdmins = admins.map(a => 
      a.username === currentUser.username ? updatedAdmin : a
    );
    
    setAdmins(updatedAdmins);
    localStorage.setItem(AUTH_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    // Update session
    const updatedSession = {
      ...currentUser,
      needsPasswordChange: false,
      isDefaultPassword: false
    };
    
    setCurrentUser(updatedSession);
    localStorage.setItem(AUTH_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(updatedSession));
    
    console.log('✅ Password updated for:', currentUser.username);
    
    return { success: true };
  };

  // Force password change (for default passwords)
  const forcePasswordChange = (newPassword) => {
    if (!currentUser) throw new Error('Not logged in');
    
    const validation = validatePasswordStrength(newPassword);
    if (!validation.isValid) {
      throw new Error(`New password is weak: ${validation.errors.join(', ')}`);
    }
    
    // Prevent using default password
    if (newPassword === 'REMOVED') {
      throw new Error('Cannot use the default password');
    }
    
    const updatedAdmins = admins.map(admin => 
      admin.username === currentUser.username ? {
        ...admin,
        passwordHash: hashPassword(newPassword),
        lastPasswordChange: new Date().toISOString(),
        requiresPasswordChange: false,
        isDefault: false // No longer using default password
      } : admin
    );
    
    setAdmins(updatedAdmins);
    localStorage.setItem(AUTH_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    const updatedSession = { 
      ...currentUser, 
      needsPasswordChange: false,
      isDefaultPassword: false
    };
    
    setCurrentUser(updatedSession);
    localStorage.setItem(AUTH_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(updatedSession));
    
    console.log('✅ Forced password change for:', currentUser.username);
    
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
    localStorage.setItem(AUTH_CONFIG.ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
    
    console.log('🗑️ Removed admin:', username);
    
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
      lastPasswordChange: a.lastPasswordChange,
      requiresPasswordChange: a.requiresPasswordChange,
      isDefault: a.isDefault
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
      sessionTimeout: AUTH_CONFIG.SESSION_TIMEOUT,
      maxLoginAttempts: AUTH_CONFIG.MAX_LOGIN_ATTEMPTS,
      lockoutTime: AUTH_CONFIG.LOCKOUT_TIME,
      passwordExpiryDays: AUTH_CONFIG.PASSWORD_EXPIRY_DAYS,
      usingHardcoded: AUTH_CONFIG.USING_HARDCODED,
      environment: AUTH_CONFIG.IS_PRODUCTION ? 'production' : 'development'
    }
  };
};