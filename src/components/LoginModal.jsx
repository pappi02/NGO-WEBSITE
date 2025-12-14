// Update your existing LoginModal.jsx
export const LoginModal = ({ onLogin, onClose, error, isLoading }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    
    if (!username || !password) {
      setLocalError('Please enter both username and password');
      return;
    }

    try {
      const success = await onLogin(username, password);
      if (!success && !error) {
        setLocalError('Login failed. Please check your credentials.');
      }
    } catch (err) {
      setLocalError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-gray-900/90 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="max-w-md w-[90%] bg-white rounded-xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-800">🔐 Admin Login</h2>
            <p className="text-sm text-gray-600 mt-1">Enter your credentials to continue</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
            disabled={isLoading}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter username"
              disabled={isLoading}
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter password"
              disabled={isLoading}
            />
          </div>

          {(error || localError) && (
            <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
              ⚠️ {error || localError}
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
                  Verifying...
                </>
              ) : (
                'Login'
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            <p className="font-medium mb-2">⚠️ Security Information:</p>
            <ul className="space-y-1">
              <li>• Default admin: <code className="bg-gray-100 px-1 rounded">mnyangweso_admin</code></li>
              <li>• Change default password immediately</li>
              <li>• Session automatically logs out after 2 hours</li>
              <li>• 5 failed attempts lock account for 30 minutes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};