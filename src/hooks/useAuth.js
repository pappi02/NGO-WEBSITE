import { useState, useEffect } from 'react';

const ADMIN_STORAGE_KEY = 'ngo_admins';
const CURRENT_ADMIN_KEY = 'current_admin';

const defaultAdmin = {
  username: 'mnyangweso_admin',
  password: 'Foundation2024!',
  role: 'super_admin'
};

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [admins, setAdmins] = useState([defaultAdmin]);

  useEffect(() => {
    // Load admins from localStorage
    const storedAdmins = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (storedAdmins) {
      setAdmins(JSON.parse(storedAdmins));
    } else {
      // Initialize with default admin
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify([defaultAdmin]));
    }

    // Check if user is already logged in
    const storedUser = localStorage.getItem(CURRENT_ADMIN_KEY);
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCurrentUser(user);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (username, password) => {
    const admin = admins.find(a => a.username === username && a.password === password);
    if (admin) {
      setCurrentUser(admin);
      setIsAuthenticated(true);
      localStorage.setItem(CURRENT_ADMIN_KEY, JSON.stringify(admin));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(CURRENT_ADMIN_KEY);
  };

  const addAdmin = (newAdmin) => {
    if (!newAdmin.password) {
      throw new Error('Password is required for new admin');
    }
    const adminWithDate = { ...newAdmin, createdAt: new Date().toISOString() };
    const updatedAdmins = [...admins, adminWithDate];
    setAdmins(updatedAdmins);
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
  };

  const removeAdmin = (username) => {
    const updatedAdmins = admins.filter(a => a.username !== username);
    setAdmins(updatedAdmins);
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));
  };

  const updateAdmin = (username, updatedData) => {
    const updatedAdmins = admins.map(admin =>
      admin.username === username ? { ...admin, ...updatedData } : admin
    );
    setAdmins(updatedAdmins);
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmins));

    // Update current user if it's the same
    if (currentUser && currentUser.username === username) {
      const updatedUser = { ...currentUser, ...updatedData };
      setCurrentUser(updatedUser);
      localStorage.setItem(CURRENT_ADMIN_KEY, JSON.stringify(updatedUser));
    }
  };

  const updatePassword = (oldPassword, newPassword) => {
    if (!currentUser) return false;
    if (currentUser.password !== oldPassword) return false;
    updateAdmin(currentUser.username, { password: newPassword });
    return true;
  };

  return {
    isAuthenticated,
    currentUser,
    admins,
    login,
    logout,
    addAdmin,
    removeAdmin,
    updateAdmin,
    updatePassword
  };
};
