// src/components/PasswordChangeModal.jsx
import React, { useState } from 'react';

const PasswordChangeModal = ({ isExpired, onClose, onSubmit, validatePassword }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePasswordChange = (password) => {
    setNewPassword(password);
    if (validatePassword) {
      const result = validatePassword(password);
      setPasswordStrength(result);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!isExpired && !currentPassword) {
      setError('Current password is required');
      return;
    }

    if (!newPassword) {
      setError('New password is required');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (passwordStrength && !passwordStrength.isValid) {
      setError(`Password requirements: ${passwordStrength.errors.join(', ')}`);
      return;
    }

    setIsLoading(true);
    try {
      const result = await onSubmit(currentPassword, newPassword);
      if (result.success) {
        setSuccess('Password changed successfully!');
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setError(result.error || 'Failed to change password');
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const getStrengthColor = (score) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-gray-900/90 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="max-w-md w-[90%] bg-white rounded-xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {isExpired ? '🔐 Password Change Required' : '🔑 Change Password'}
            </h2>
            {isExpired && (
              <p className="text-sm text-red-600 mt-1">
                Your password has expired. You must change it to continue.
              </p>
            )}
          </div>
          {!isExpired && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
              disabled={isLoading}
            >
              ×
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isExpired && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter current password"
                disabled={isLoading}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => handlePasswordChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter new password"
              disabled={isLoading}
            />
            
            {passwordStrength && (
              <div className="mt-2">
                <div className="flex justify-between text-xs mb-1">
                  <span>Password Strength:</span>
                  <span className="font-medium">{passwordStrength.score}/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getStrengthColor(passwordStrength.score)}`}
                    style={{ width: `${Math.min(passwordStrength.score, 100)}%` }}
                  ></div>
                </div>
                {passwordStrength.errors.length > 0 && (
                  <ul className="mt-2 text-xs text-red-600 space-y-1">
                    {passwordStrength.errors.map((err, idx) => (
                      <li key={idx}>• {err}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Confirm new password"
              disabled={isLoading}
            />
          </div>

          {/* Password Requirements */}
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <p className="text-sm font-medium text-gray-700 mb-2">Password Requirements:</p>
            <ul className="text-xs text-gray-600 space-y-1">
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                At least 12 characters
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Uppercase & lowercase letters
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                At least one number
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                At least one special character
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                No repeated characters (aaa, 111)
              </li>
            </ul>
          </div>

          {error && (
            <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="text-green-600 text-sm bg-green-50 p-3 rounded-lg">
              ✅ {success}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  Processing...
                </>
              ) : (
                'Change Password'
              )}
            </button>
            
            {!isExpired && (
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium disabled:opacity-50"
              >
                Cancel
              </button>
            )}
          </div>
          
          {isExpired && (
            <p className="text-xs text-center text-gray-500 mt-4">
              ⚠️ You cannot close this window until you change your password
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default PasswordChangeModal;