import React, { useState, useEffect } from 'react';
import { AdminDashboard } from '../components/AdminDashboard';
import GoogleFormsIntegration from '../components/GoogleFormsIntegration';
import { useAuth } from '../hooks/useAuth';
import LoginModal from '../components/LoginModal';

const AdminPage = () => {
  const { 
    isAuthenticated, 
    currentUser, 
    login, 
    logout
  } = useAuth();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [showLogin, setShowLogin] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [triggerAddAdmin, setTriggerAddAdmin] = useState(false);
  const [recentActivities, setRecentActivities] = useState([]);
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  // Load activities from localStorage on mount
  useEffect(() => {
    const savedActivities = localStorage.getItem('adminActivities');
    if (savedActivities) {
      try {
        setRecentActivities(JSON.parse(savedActivities));
      } catch (e) {
        console.error('Error loading activities:', e);
      }
    }
  }, []);

  // Function to add activity
  const addActivity = (action, itemType, itemName) => {
    const activity = {
      id: Date.now(),
      action,
      itemType,
      itemName,
      timestamp: new Date(),
      formattedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    const updatedActivities = [activity, ...recentActivities].slice(0, 10); // Keep last 10 activities
    setRecentActivities(updatedActivities);
    localStorage.setItem('adminActivities', JSON.stringify(updatedActivities));
  };

  const tabs = [
    {
      key: 'overview',
      title: 'Overview',
      icon: '📊',
      description: 'Dashboard and statistics',
      columns: []
    },
    {
      key: 'forms',
      title: 'Form Submissions',
      icon: '📋',
      description: 'View and manage form responses',
      columns: []
    },
    {
      key: 'blogs',
      title: 'Blogs',
      icon: '📝',
      description: 'Manage blog posts and articles',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'content', label: 'Content', render: (content) => content?.substring(0, 100) + '...' },
        { key: 'image', label: 'Image' },
        { key: 'date', label: 'Date' },
        { key: 'tags', label: 'Tags', render: (tags) => tags?.join(', ') }
      ]
    },
    {
      key: 'events',
      title: 'Events',
      icon: '📅',
      description: 'Organize and track events',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'date', label: 'Date' },
        { key: 'time', label: 'Time' },
        { key: 'location', label: 'Location' }
      ]
    },
    {
      key: 'projects',
      title: 'Projects',
      icon: '🎯',
      description: 'Oversee project initiatives',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'goal', label: 'Goal' },
        { key: 'raised', label: 'Raised' },
        { key: 'status', label: 'Status' }
      ]
    },
    {
      key: 'staff',
      title: 'Staff',
      icon: '👥',
      description: 'Manage team members and staff',
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'position', label: 'Position' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'location', label: 'Location' }
      ]
    },
    {
      key: 'news',
      title: 'News',
      icon: '📰',
      description: 'Manage latest news and announcements',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'content', label: 'Content', render: (content) => content?.substring(0, 100) + '...' },
        { key: 'category', label: 'Category' },
        { key: 'date', label: 'Date' },
        { key: 'author', label: 'Author' }
      ]
    },
    {
      key: 'admins',
      title: 'Admins',
      icon: '👤',
      description: 'Manage admin accounts',
      columns: [
        { key: 'username', label: 'Username' },
        { key: 'createdAt', label: 'Created At', render: (date) => new Date(date).toLocaleDateString() },
        { key: 'createdBy', label: 'Created By' }
      ]
    }
  ];

  const currentTab = tabs.find(tab => tab.key === activeTab);

  const handleLogin = async (username, password) => {
    setIsLoading(true);
    setLoginError('');
    
    try {
      const result = await login(username, password);
      
      if (result.success) {
        setShowLogin(false);
        return true;
      }
    } catch (error) {
      setLoginError(error.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setActiveTab('overview');
  };

  // Show login modal if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="font-['Inter'] bg-gray-50 min-h-screen p-4 text-gray-700">
        <div className="max-w-md mx-auto mt-20">
          <div className="bg-white rounded-xl p-8 shadow-xl text-center">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-3xl text-white">🔐</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Mary Nyangweso Foundation Admin Portal</h1>
              <p className="text-gray-600">Secure Administration Dashboard</p>
            </div>
            
            <button
              onClick={() => setShowLogin(true)}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  Processing...
                </>
              ) : (
                '🔐 Admin Login'
              )}
            </button>
            
            <div className="mt-6 text-sm text-gray-500">
              <p className="mb-2">⚠️ <strong>Security Notice:</strong></p>
              <ul className="text-left space-y-1 text-xs">
                <li>• 5 failed attempts will lock account for 30 minutes</li>
                <li>• Change default password on first login</li>
                <li>• Access to volunteer, partner, and supporter form submissions</li>
              </ul>
            </div>
          </div>
        </div>
        
        {showLogin && (
          <LoginModal
            onLogin={handleLogin}
            onClose={() => {
              setShowLogin(false);
              setLoginError('');
            }}
            error={loginError}
            isLoading={isLoading}
          />
        )}
      </div>
    );
  }

  // Render Google Forms Integration when forms tab is selected
  const renderFormsContent = () => {
    return <GoogleFormsIntegration />;
  };

  // Render Overview Dashboard
  const renderOverviewContent = () => {
    return (
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Welcome back, {currentUser?.username}!</h2>
              <p className="text-blue-100">Here's what's happening with your forms and content today.</p>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-lg">
              <p className="text-sm">Last Login: {currentUser?.lastLogin ? new Date(currentUser.lastLogin).toLocaleString() : 'Today'}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => setActiveTab('forms')}
                className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center justify-between group"
              >
                <div>
                  <p className="font-medium text-blue-800">Manage Form Submissions</p>
                  <p className="text-sm text-blue-600">View and respond to all form responses</p>
                </div>
                <span className="text-blue-500 group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.length === 0 ? (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-gray-500">📋</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">No recent activity</p>
                    <p className="text-xs text-gray-500">Activity will appear here as you make changes</p>
                  </div>
                </div>
              ) : (
                recentActivities.map((activity) => {
                  const getActivityIcon = () => {
                    if (activity.action === 'added') return '✨';
                    if (activity.action === 'updated') return '✏️';
                    if (activity.action === 'deleted') return '🗑️';
                    return '📝';
                  };

                  const getActivityColor = () => {
                    if (activity.action === 'added') return { bg: 'bg-green-100', text: 'text-green-600' };
                    if (activity.action === 'updated') return { bg: 'bg-blue-100', text: 'text-blue-600' };
                    if (activity.action === 'deleted') return { bg: 'bg-red-100', text: 'text-red-600' };
                    return { bg: 'bg-gray-100', text: 'text-gray-600' };
                  };

                  const colors = getActivityColor();
                  return (
                    <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`w-8 h-8 ${colors.bg} rounded-full flex items-center justify-center`}>
                        <span className={colors.text}>{getActivityIcon()}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{activity.action.charAt(0).toUpperCase() + activity.action.slice(1)} {activity.itemType} "{activity.itemName}"</p>
                        <p className="text-xs text-gray-500">{activity.formattedTime}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverviewContent();
      case 'forms':
        return renderFormsContent();
      default:
        return (
          <AdminDashboard
            dataType={currentTab.key}
            title={currentTab.title}
            columns={currentTab.columns}
            triggerAddModal={currentTab.key === 'admins' && triggerAddAdmin}
            onAddModalConsumed={() => setTriggerAddAdmin(false)}
            onActivity={addActivity}
          />
        );
    }
  };

  return (
    <div className="font-['Inter'] bg-gray-50 min-h-screen p-4 text-gray-700">
      {/* Security Enhanced Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-6 rounded-xl mb-6 shadow-xl shadow-blue-500/40 relative overflow-hidden">
        {/* Security badge */}
        <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <span>🔒</span>
          <span>Secure Session</span>
        </div>
        
        <div className="flex justify-between items-center flex-wrap">
          <div className="max-w-[60%]">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">Mary Nyangweso Foundation Admin</h1>
              <span className="text-sm bg-white/20 px-2 py-1 rounded">v2.0</span>
            </div>
            <p className="text-base font-normal opacity-85">Empowering Communities Through Transparent Management</p>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span>Session Active</span>
              </div>
              {currentUser?.lastLogin && (
                <div className="opacity-75">
                  Last login: {new Date(currentUser.lastLogin).toLocaleDateString()}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex gap-4 font-semibold text-base items-center">
            <div className="flex items-center gap-2 bg-white/15 p-2 px-4 rounded-full shadow-md">
              <span className="text-xl">👤</span>
              <div>
                <span className="text-white block">{currentUser?.username}</span>
                <span className="text-white/80 text-xs block capitalize">{currentUser?.role}</span>
              </div>
            </div>
            
            <button
              onClick={() => setShowPasswordChange(true)}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors duration-200 font-medium text-sm flex items-center gap-2"
              title="Change Password"
            >
              <span>🔑</span>
              <span>Change Password</span>
            </button>
            
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200 font-medium text-sm flex items-center gap-2"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Security Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Session Status</p>
              <p className="text-lg font-bold">Active</p>
            </div>
            <span className="text-2xl">🟢</span>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Security Level</p>
              <p className="text-lg font-bold">Enhanced</p>
            </div>
            <span className="text-2xl">🛡️</span>
          </div>
        </div>
      </div>

      {/* Enhanced Tab Navigation */}
      <nav className="mb-6">
        <div className="flex gap-4 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`bg-white rounded-lg p-3 shadow-md cursor-pointer flex flex-col items-center flex-1 min-w-[150px] transition-all duration-300 border-2 hover:shadow-lg hover:-translate-y-1 ${
                activeTab === tab.key 
                  ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-white shadow-xl shadow-blue-500/20' 
                  : 'border-gray-200 hover:border-blue-400'
              }`}
              title={tab.description}
            >
              <span className="text-2xl mb-1">{tab.icon}</span>
              <span className="font-bold text-base text-gray-800">{tab.title}</span>
              <span className="text-xs text-gray-500 text-center mt-1">{tab.description}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <main className="bg-white rounded-xl p-6 shadow-xl border border-gray-100">
        {renderContent()}
      </main>
      
      {/* Security Footer */}
      <footer className="mt-6 text-center text-sm text-gray-500">
        <div className="flex items-center justify-center gap-2">
          <span>🔒</span>
          <span>Secure Admin Portal • Session automatically expires after 2 hours of inactivity</span>
          <span>🔒</span>
        </div>
        <p className="mt-1 text-xs">All actions are logged and monitored for security purposes</p>
      </footer>
    </div>
  );
};

export default AdminPage;