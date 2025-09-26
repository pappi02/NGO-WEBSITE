import React, { useState } from 'react';
import { AdminDashboard } from '../components/AdminDashboard';
import { useAuth } from '../hooks/useAuth';
import LoginModal from '../components/LoginModal';

const AdminPage = () => {
  const { isAuthenticated, currentUser, login, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('blogs');
  const [showLogin, setShowLogin] = useState(false);

  const tabs = [
    {
      key: 'overview',
      title: 'Overview',
      icon: '📊',
      description: 'Dashboard and statistics',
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
    ...(currentUser?.role === 'super_admin' ? [{
      key: 'admins',
      title: 'Admins',
      icon: '👥',
      description: 'Manage admin accounts',
      columns: [
        { key: 'username', label: 'Username' },
        { key: 'role', label: 'Role' },
        { key: 'createdAt', label: 'Created At', render: (date) => new Date(date).toLocaleDateString() }
      ]
    }] : [])
  ];

  const currentTab = tabs.find(tab => tab.key === activeTab);

  const handleLogin = (username, password) => {
    const success = login(username, password);
    if (success) {
      setShowLogin(false);
    }
    return success;
  };

  const handleLogout = () => {
    logout();
    setActiveTab('blogs');
  };

  // Show login modal if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="font-['Inter'] bg-gray-50 min-h-screen p-4 text-gray-700">
        <div className="max-w-md mx-auto mt-20">
          <div className="bg-white rounded-xl p-8 shadow-xl text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">NGO Admin Portal</h1>
            <p className="text-gray-600 mb-6">Please login to access the admin dashboard</p>
            <button
              onClick={() => setShowLogin(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Login
            </button>
          </div>
        </div>
        {showLogin && (
          <LoginModal
            onLogin={handleLogin}
            onClose={() => setShowLogin(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="font-['Inter'] bg-gray-50 min-h-screen p-4 text-gray-700">
      {/* Professional Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-6 rounded-xl mb-6 shadow-xl shadow-blue-500/40">
        <div className="flex justify-between items-center flex-wrap">
          <div className="max-w-[60%]">
            <h1 className="text-3xl font-bold mb-1">NGO Admin Portal</h1>
            <p className="text-base font-normal opacity-85">Empowering Communities Through Transparent Management</p>
          </div>
          <div className="flex gap-6 font-semibold text-base items-center">
            <div className="flex items-center gap-2 bg-white/15 p-2 px-4 rounded-full shadow-md">
              <span className="text-xl">👤</span>
              <span className="text-white">Welcome, {currentUser?.username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200 font-medium"
            >
              Logout
            </button>
            <div className="flex items-center gap-2 bg-white/15 p-2 px-4 rounded-full shadow-md">
              <span className="text-xl">👥</span>
              <span className="text-white">Active Users: 1,247</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 p-2 px-4 rounded-full shadow-md">
              <span className="text-xl">📊</span>
              <span className="text-white">System Health: 98%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Tab Navigation */}
      <nav className="mb-6">
        <div className="flex gap-4 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`bg-white rounded-lg p-3 shadow-md cursor-pointer flex flex-col items-center flex-1 min-w-[150px] transition-all duration-300 border-2 border-gray-300 hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 ${activeTab === tab.key ? 'border-blue-600 bg-blue-50 shadow-xl shadow-blue-500/50' : ''}`}
              title={tab.description}
            >
              <span className="text-2xl mb-1">{tab.icon}</span>
              <span className="font-bold text-base text-blue-800">{tab.title}</span>
              <span className="text-sm text-gray-500 text-center mt-1">{tab.description}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <main className="bg-white rounded-xl p-6 shadow-xl">
        <AdminDashboard
          dataType={currentTab.key}
          title={currentTab.title}
          columns={currentTab.columns}
        />
      </main>
    </div>
  );
};

export default AdminPage;
