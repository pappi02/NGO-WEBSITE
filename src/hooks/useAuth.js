import { useState, useEffect } from 'react';

const debugLog = (...args) => {
  if (import.meta.env.DEV) console.log(...args);
};

const hashPassword = async (password) => {
  if (!password) return '';
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('Secure hashing is not supported in this environment.');
  }
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const DEFAULT_SUPER_ADMIN_PASSWORD_HASH = '66f5473d4a1f76158fc5050335a8cdcd703cc55706f771b3a098f5762be007f7';
const DEFAULT_ADMIN_PASSWORD_HASH = 'c5c38a32bc6f18a4506d27f128234a56270d75afc5ec119a47b86f3697a100f0';

// CONFIGURATION - Environment variable auth (permanent admins)
const getAuthConfig = () => {
  const isProduction = import.meta.env.PROD;
  
  // Two permanent admin accounts from environment variables (hashed)
  const SUPER_ADMIN_USERNAME = import.meta.env.VITE_SUPER_ADMIN_USERNAME || 'superadmin';
  const SUPER_ADMIN_PASSWORD_HASH = import.meta.env.VITE_SUPER_ADMIN_PASSWORD_HASH || DEFAULT_SUPER_ADMIN_PASSWORD_HASH;
  const ADMIN_USERNAME = import.meta.env.VITE_ADMIN_USERNAME || 'admin';
  const ADMIN_PASSWORD_HASH = import.meta.env.VITE_ADMIN_PASSWORD_HASH || DEFAULT_ADMIN_PASSWORD_HASH;

  debugLog('🔧 Auth System Initialized:', {
    mode: isProduction ? 'Production' : 'Development',
    permanentAdmins: 2,
    superAdmin: SUPER_ADMIN_USERNAME,
    admin: ADMIN_USERNAME,
    environment: import.meta.env.MODE,
    hashedCredentials: true
  });

  return {
    // Permanent admin credentials (hashed)
    ADMINS: [
      {
        username: SUPER_ADMIN_USERNAME,
        passwordHash: SUPER_ADMIN_PASSWORD_HASH,
        role: 'superadmin'
      },
      {
        username: ADMIN_USERNAME,
        passwordHash: ADMIN_PASSWORD_HASH,
        role: 'admin'
      }
    ],
    
    // Security settings
    SESSION_TIMEOUT: 5 * 60 * 1000, // 5 minutes of inactivity
    
    // Storage keys
    CURRENT_ADMIN_KEY: 'current_admin_env_' + (isProduction ? 'prod' : 'dev'),
    
    IS_PRODUCTION: isProduction
  };
};

// Initialize config
const AUTH_CONFIG = getAuthConfig();

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Track user activity for session timeout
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

    // Check session every 30 seconds for 5-minute timeout
    const sessionCheck = setInterval(() => {
      const expiryTime = localStorage.getItem('session_expiry');
      const idleTime = Date.now() - lastActivity;
      
      if (!expiryTime || Date.now() > parseInt(expiryTime) || idleTime > AUTH_CONFIG.SESSION_TIMEOUT) {
        debugLog('⏱️ Inactivity timeout triggered after', Math.floor(idleTime / 1000), 'seconds');
        logout();
      }
    }, 30000);

    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, updateActivity);
      });
      clearInterval(sessionCheck);
    };
  }, [isAuthenticated, lastActivity]);

  // Initialize auth on mount - check for existing session
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setLoading(true);

        // Attempt session restore
        const sessionExpiry = localStorage.getItem('session_expiry');
        const storedUser = localStorage.getItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);

        if (storedUser && sessionExpiry && Date.now() < parseInt(sessionExpiry)) {
          const user = JSON.parse(storedUser);
          // Verify the user still exists in our admin list
          const adminExists = AUTH_CONFIG.ADMINS.find(a => a.username === user.username);
          if (adminExists) {
            setCurrentUser(user);
            setIsAuthenticated(true);
            setLastActivity(Date.now());
            debugLog('🔓 Auto-login successful for:', user.username);
          } else {
            // User no longer exists in admin list
            localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
            localStorage.removeItem('session_expiry');
            debugLog('🔐 Session invalid - user not found');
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

  // Login function - verify against environment variables (hashed)
  const login = async (username, password) => {
    debugLog('🔑 Login attempt for:', username);

    const passwordHash = await hashPassword(password);

    // Find admin in our permanent list
    const admin = AUTH_CONFIG.ADMINS.find(
      (a) => a.username === username && a.passwordHash === passwordHash
    );

    if (!admin) {
      throw new Error('Invalid username or password');
    }

    const userSession = {
      username: admin.username,
      role: admin.role,
      lastLogin: new Date().toISOString()
    };

    setCurrentUser(userSession);
    setIsAuthenticated(true);
    setLastActivity(Date.now());

    const expiryTime = Date.now() + AUTH_CONFIG.SESSION_TIMEOUT;
    localStorage.setItem(AUTH_CONFIG.CURRENT_ADMIN_KEY, JSON.stringify(userSession));
    localStorage.setItem('session_expiry', expiryTime.toString());

    debugLog('✅ Login successful:', username);

    return {
      success: true,
      user: userSession
    };
  };

  // Logout function
  const logout = () => {
    debugLog('👋 Logging out:', currentUser?.username);
    
    // Show notification before logout
    if (isAuthenticated) {
      const message = '⏱️ Session expired due to inactivity. Please login again.';
      // Try to use SweetAlert if available
      try {
        const Swal = window.Swal;
        if (Swal && typeof Swal.fire === 'function') {
          Swal.fire({
            icon: 'warning',
            title: 'Session Expired',
            text: 'You have been logged out due to 5 minutes of inactivity.',
            confirmButtonColor: '#3085d6',
            allowOutsideClick: false
          });
        } else {
          alert(message);
        }
      } catch (e) {
        alert(message);
      }
    }
    
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_CONFIG.CURRENT_ADMIN_KEY);
    localStorage.removeItem('session_expiry');
  };

  return {
    // State
    isAuthenticated,
    currentUser,
    admins: AUTH_CONFIG.ADMINS.map(a => ({
      id: a.username,
      username: a.username,
      role: a.role
    })), // Return admin list without passwords
    loading,
    
    // Actions
    login,
    logout,
    
    // Security info
    securityConfig: {
      sessionTimeout: AUTH_CONFIG.SESSION_TIMEOUT,
      permanentAdmins: true,
      adminCount: AUTH_CONFIG.ADMINS.length,
      environment: AUTH_CONFIG.IS_PRODUCTION ? 'production' : 'development'
    }
  };
};
