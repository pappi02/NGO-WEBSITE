import { useState, useEffect } from 'react';
import { hashPassword, verifyPassword } from '../utils/crypto';
import { getAllAdmins, getAdminByUsername, saveAdmin, deleteAdminByUsername, ensureDbInitialized } from '../services/db';

// CONFIGURATION - Plaintext auth (frontend-only)
const getAuthConfig = () => {
  const isProduction = import.meta.env.PROD;
  const ENV_USERNAME = import.meta.env.VITE_ADMIN_USER || 'admin';
  const ENV_PASSWORD = import.meta.env.VITE_ADMIN_PASS || 'REMOVED';

  console.log('🔧 Auth System Initialized:', {
    mode: isProduction ? 'Production' : 'Development',
    usingEnvCredentials: true,
    username: ENV_USERNAME,
    passwordLength: (ENV_PASSWORD || '').length,
    environment: import.meta.env.MODE
  });

  return {
    ADMIN_USERNAME: ENV_USERNAME,
    ADMIN_PASSWORD: ENV_PASSWORD,
    
    // Security settings
    SESSION_TIMEOUT: 2 * 60 * 60 * 1000, // 2 hours
    // Lockout disabled for plaintext approach
    MAX_LOGIN_ATTEMPTS: 0,
    LOCKOUT_TIME: 0,
    
    // Storage keys
    ADMIN_STORAGE_KEY: 'ngo_admins_v5_hardcoded_' + (isProduction ? 'prod' : 'dev'),
    CURRENT_ADMIN_KEY: 'current_admin_v5_hardcoded_' + (isProduction ? 'prod' : 'dev'),
    LOGIN_ATTEMPTS_KEY: 'login_attempts_disabled',
    
    // Password requirements
    MIN_PASSWORD_LENGTH: 12,
    REQUIRE_COMPLEXITY: true,
    PASSWORD_EXPIRY_DAYS: 90,
    
    IS_PRODUCTION: isProduction,
    USING_HARDCODED: false
  };
};

// Initialize config
const AUTH_CONFIG = getAuthConfig();

// Generate initial admin with hardcoded credentials
const getDefaultAdmin = () => {
  const { ADMIN_USERNAME, ADMIN_PASSWORD, IS_PRODUCTION } = AUTH_CONFIG;
  
  console.log('🔐 Creating DEFAULT admin account:', {
    username: ADMIN_USERNAME,
    environment: IS_PRODUCTION ? 'Production' : 'Development',
    warning: 'FIRST LOGIN REQUIRES PASSWORD CHANGE'
  });
  
  // Plaintext password for frontend-only admin
  const plaintextPassword = ADMIN_PASSWORD;
  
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
    password: plaintextPassword,
    role: 'admin',
    createdAt: new Date().toISOString(),
    lastPasswordChange: null,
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
    AUTH_CONFIG.ADMIN_PASSWORD, // Prevent using the default password
    'REMOVED' // Also block the legacy default explicitly
  ];
  
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push('Password is too common and easily guessable');
  }
  
  // Check for incremental patterns
  if (/^(?=.*[0-9])[0-9]+$/.test(password) && password.length <= 6) {
    errors.push('Password appears to be a simple numeric sequence');
  }
  
  // Prevent using the default password
  if (password === AUTH_CONFIG.ADMIN_PASSWORD || password === 'REMOVED') {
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
    const initializeAuth = async () => {
      try {
        setLoading(true);
        await ensureDbInitialized();

        let loadedAdmins = await getAllAdmins();

        if (!loadedAdmins || loadedAdmins.length === 0) {
          const defaultAdmin = getDefaultAdmin();
          const { hash, salt } = await hashPassword(defaultAdmin.password);
          const record = {
            username: defaultAdmin.username,
            passwordHash: hash,
            passwordSalt: salt,
            role: defaultAdmin.role,
            createdAt: defaultAdmin.createdAt,
            createdBy: defaultAdmin.createdBy,
            lastPasswordChange: defaultAdmin.lastPasswordChange,
            requiresPasswordChange: true,
            isDefault: true
          };
          await saveAdmin(record);
          loadedAdmins = [record];
          console.log('✅ Created new default admin account (hashed)');
        }

        const sanitized = loadedAdmins.map(a => ({
          username: a.username,
          role: a.role,
          createdAt: a.createdAt,
          createdBy: a.createdBy,
          lastPasswordChange: a.lastPasswordChange,
          requiresPasswordChange: a.requiresPasswordChange,
          isDefault: !!a.isDefault
        }));
        setAdmins(sanitized);

        // Attempt session restore
        const sessionExpiry = localStorage.getItem('session_expiry');
        const storedUser = localStorage.getItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);

        if (storedUser && sessionExpiry && Date.now() < parseInt(sessionExpiry)) {
          const user = JSON.parse(storedUser);
          const adminRecord = await getAdminByUsername(user.username);
          if (adminRecord && !isPasswordExpired(adminRecord.lastPasswordChange)) {
            setCurrentUser(user);
            setIsAuthenticated(true);
            setLastActivity(Date.now());
            console.log('🔓 Auto-login successful for:', user.username);
          } else {
            localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
            localStorage.removeItem('session_expiry');
            console.log('🔐 Session expired or password needs change');
          }
        } else {
          localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
          localStorage.removeItem('session_expiry');
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
        localStorage.removeItem('session_expiry');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (username, password) => {
    console.log('🔑 Login attempt for:', username);

    const admin = await getAdminByUsername(username);
    if (!admin) {
      throw new Error('Invalid username or password');
    }

    const matched = await verifyPassword(password, admin.passwordHash, admin.passwordSalt);
    if (!matched) {
      throw new Error('Invalid username or password');
    }

    const passwordExpired = isPasswordExpired(admin.lastPasswordChange);
    const needsPasswordChange = admin.requiresPasswordChange || passwordExpired;

    const userSession = {
      username: admin.username,
      role: admin.role,
      lastLogin: new Date().toISOString(),
      needsPasswordChange,
      isDefaultPassword: admin.isDefault && admin.requiresPasswordChange
    };

    setCurrentUser(userSession);
    setIsAuthenticated(true);
    setLastActivity(Date.now());

    const expiryTime = Date.now() + AUTH_CONFIG.SESSION_TIMEOUT;
    localStorage.setItem(AUTH_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(userSession));
    localStorage.setItem('session_expiry', expiryTime.toString());

    return {
      success: true,
      needsPasswordChange,
      passwordExpired,
      isDefaultPassword: admin.isDefault,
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

  const addAdmin = async (newAdmin) => {
    if (!currentUser) {
      throw new Error('Not logged in');
    }

    if (!newAdmin?.username) throw new Error('Username is required');

    const existing = await getAdminByUsername(newAdmin.username);
    if (existing) {
      throw new Error('Username already exists');
    }

    const DEFAULT_PASSWORD = AUTH_CONFIG.ADMIN_PASSWORD || 'REMOVED';
    const chosenPassword = newAdmin.password && newAdmin.password.trim().length > 0
      ? newAdmin.password.trim()
      : DEFAULT_PASSWORD;

    const { hash, salt } = await hashPassword(chosenPassword);

    const adminRecord = {
      username: newAdmin.username,
      passwordHash: hash,
      passwordSalt: salt,
      role: 'admin',
      createdAt: newAdmin.createdAt || new Date().toISOString(),
      createdBy: newAdmin.createdBy || currentUser?.username || 'system',
      lastPasswordChange: null,
      requiresPasswordChange: !newAdmin.password,
      isDefault: false
    };

    await saveAdmin(adminRecord);

    setAdmins(prev => ([
      ...prev,
      {
        username: adminRecord.username,
        role: adminRecord.role,
        createdAt: adminRecord.createdAt,
        createdBy: adminRecord.createdBy,
        lastPasswordChange: adminRecord.lastPasswordChange,
        requiresPasswordChange: adminRecord.requiresPasswordChange,
        isDefault: adminRecord.isDefault
      }
    ]));

    console.log('✅ Added new admin (hashed, change on first login):', newAdmin.username);

    return { success: true, admin: adminRecord };
  };

  // Update admin details (no role hierarchy enforced)
  const updateAdmin = async (username, updates = {}) => {
    if (!currentUser) {
      throw new Error('Not logged in');
    }
    if (!username) throw new Error('Username is required');

    const target = await getAdminByUsername(username);
    if (!target) throw new Error('Admin not found');

    const { createdAt, createdBy, password, ...restUpdates } = updates;

    let nextRecord = {
      ...target,
      ...restUpdates,
      username: target.username,
      createdAt: target.createdAt,
      createdBy: target.createdBy
    };

    if (password) {
      const { hash, salt } = await hashPassword(password);
      nextRecord = {
        ...nextRecord,
        passwordHash: hash,
        passwordSalt: salt,
        lastPasswordChange: new Date().toISOString(),
        requiresPasswordChange: false,
        isDefault: false
      };
    }

    await saveAdmin(nextRecord);

    setAdmins(prev => prev.map(a => (
      a.username === username ? {
        username: nextRecord.username,
        role: nextRecord.role,
        createdAt: nextRecord.createdAt,
        createdBy: nextRecord.createdBy,
        lastPasswordChange: nextRecord.lastPasswordChange,
        requiresPasswordChange: nextRecord.requiresPasswordChange,
        isDefault: nextRecord.isDefault
      } : a
    )));

    return { success: true };
  };

  const updatePassword = async (oldPassword, newPassword) => {
    if (!currentUser) throw new Error('Not logged in');

    const adminRecord = await getAdminByUsername(currentUser.username);
    if (!adminRecord) throw new Error('Admin account not found');

    const matches = await verifyPassword(oldPassword, adminRecord.passwordHash, adminRecord.passwordSalt);
    if (!matches) throw new Error('Current password is incorrect');

    const validation = validatePasswordStrength(newPassword);
    if (!validation.isValid) {
      throw new Error(`New password is weak: ${validation.errors.join(', ')}`);
    }

    const newMatch = await verifyPassword(newPassword, adminRecord.passwordHash, adminRecord.passwordSalt);
    if (newMatch) {
      throw new Error('New password must be different from current password');
    }

    if (newPassword === 'REMOVED') {
      throw new Error('Cannot use the default password');
    }

    const { hash, salt } = await hashPassword(newPassword);
    const updatedRecord = {
      ...adminRecord,
      passwordHash: hash,
      passwordSalt: salt,
      lastPasswordChange: new Date().toISOString(),
      requiresPasswordChange: false,
      isDefault: false
    };

    await saveAdmin(updatedRecord);

    setAdmins(prev => prev.map(a => (
      a.username === currentUser.username ? {
        username: updatedRecord.username,
        role: updatedRecord.role,
        createdAt: updatedRecord.createdAt,
        createdBy: updatedRecord.createdBy,
        lastPasswordChange: updatedRecord.lastPasswordChange,
        requiresPasswordChange: updatedRecord.requiresPasswordChange,
        isDefault: updatedRecord.isDefault
      } : a
    )));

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
  const forcePasswordChange = async (newPassword) => {
    if (!currentUser) throw new Error('Not logged in');

    const validation = validatePasswordStrength(newPassword);
    if (!validation.isValid) {
      throw new Error(`New password is weak: ${validation.errors.join(', ')}`);
    }

    if (newPassword === 'REMOVED') {
      throw new Error('Cannot use the default password');
    }

    const adminRecord = await getAdminByUsername(currentUser.username);
    if (!adminRecord) throw new Error('Admin account not found');

    const { hash, salt } = await hashPassword(newPassword);
    const updatedRecord = {
      ...adminRecord,
      passwordHash: hash,
      passwordSalt: salt,
      lastPasswordChange: new Date().toISOString(),
      requiresPasswordChange: false,
      isDefault: false
    };

    await saveAdmin(updatedRecord);

    setAdmins(prev => prev.map(a => (
      a.username === currentUser.username ? {
        username: updatedRecord.username,
        role: updatedRecord.role,
        createdAt: updatedRecord.createdAt,
        createdBy: updatedRecord.createdBy,
        lastPasswordChange: updatedRecord.lastPasswordChange,
        requiresPasswordChange: updatedRecord.requiresPasswordChange,
        isDefault: updatedRecord.isDefault
      } : a
    )));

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

  // Remove admin (no role hierarchy)
  const removeAdmin = async (username) => {
    if (!currentUser) {
      throw new Error('Not logged in');
    }
    
    const adminToRemove = admins.find(a => a.username === username);
    if (!adminToRemove) throw new Error('Admin not found');

    if (adminToRemove.isDefault) {
      throw new Error('Cannot remove the initial admin account');
    }

    const removingSelf = currentUser?.username === username;

    await deleteAdminByUsername(username);
    const updatedAdmins = admins.filter(a => a.username !== username);
    setAdmins(updatedAdmins);

    if (removingSelf) {
      setCurrentUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
      localStorage.removeItem('session_expiry');
    }
    
    console.log('🗑️ Removed admin:', username);

    return { success: true, removedSelf: removingSelf };
  };

  return {
    // State
    isAuthenticated,
    currentUser,
    admins: admins.map(a => ({ 
      id: a.username, // Provide stable id for UI
      username: a.username, 
        role: a.role, 
        createdAt: a.createdAt,
        createdBy: a.createdBy,
      lastPasswordChange: a.lastPasswordChange,
      requiresPasswordChange: a.requiresPasswordChange,
      isDefault: a.isDefault
    })), // Never expose hashes or sensitive data
    loading,
    
    // Actions
    login,
    logout,
    addAdmin,
    updateAdmin,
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