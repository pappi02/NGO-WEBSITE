import React, { useState, useEffect } from 'react';
import useAdminData from '../hooks/useAdminData';
import { useAuth } from '../hooks/useAuth';
import SearchFilter from './SearchFilter';
import BulkActions from './BulkActions';
import ImageUpload  from './ImageUpload';
import StatsCard from './StatsCard';
import { BarChartComponent, PieChartComponent } from './ChartComponent';
import { exportToCSV, exportToJSON } from '../utils/exportUtils';
import LoadingSpinner from './LoadingSpinner';
import DataService from '../services/DataService';

export const AdminDashboard = ({ dataType, title, columns, triggerAddModal = false, onAddModalConsumed }) => {
  const auth = useAuth();
  const isAuthed = !!auth.isAuthenticated;

  const adminDataHook = useAdminData(dataType);

  // Available tags for blogs
  const availableTags = [
    'education', 'girls', 'kenya', 'empowerment', 'women', 'children', 'healthcare',
    'vaccination', 'rural', 'economic', 'success', 'community', 'development', 'youth'
  ];

  // Available categories for news
  const availableCategories = [
    'Education', 'Healthcare', 'Empowerment', 'Awards', 'Community', 'Development', 'Events', 'Success Stories'
  ];

  const isAdmins = dataType === 'admins';

  const {
    data: regularData,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    filterCategory,
    setFilterCategory,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    selectedItems,
    handleSelectItem,
    handleSelectAll,
    handleBulkDelete,
    handleBulkUpdate,
    handleAddItem: regularHandleAddItem,
    handleUpdateItem: regularHandleUpdateItem,
    handleDeleteItem: regularHandleDeleteItem,
    refreshData
  } = adminDataHook;

  const data = isAdmins ? auth.admins : regularData;

  const handleAddItem = isAdmins ? auth.addAdmin : regularHandleAddItem;
  const handleUpdateItem = isAdmins ? (username, data) => auth.updateAdmin(username, data) : regularHandleUpdateItem;
  const handleDeleteItem = isAdmins ? (username) => auth.removeAdmin(username) : regularHandleDeleteItem;

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [formData, setFormData] = useState({});
  const [allData, setAllData] = useState({ blogs: [], projects: [], events: [] });
  const [showPasswordResetModal, setShowPasswordResetModal] = useState(false);
  const [passwordResetForm, setPasswordResetForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordResetError, setPasswordResetError] = useState('');
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    if (editingItem) {
      setFormData(editingItem);
      // Set word count for content field
      if (editingItem.content) {
        const words = editingItem.content.trim().split(/\s+/).filter(word => word.length > 0);
        setWordCount(words.length);
      }
    } else {
      setFormData({});
      setWordCount(0);
    }
  }, [editingItem]);

  // Open the add modal when parent requests it (e.g., from super admin quick action)
  useEffect(() => {
    if (triggerAddModal) {
      setShowAddModal(true);
      if (onAddModalConsumed) onAddModalConsumed();
    }
  }, [triggerAddModal, onAddModalConsumed]);

  useEffect(() => {
    const loadAllData = async () => {
      const dataService = new DataService();
      const blogs = await dataService.getBlogs();
      const projects = await dataService.getProjects();
      const events = await dataService.getEvents();
      setAllData({ blogs, projects, events });
    };
    loadAllData();
  }, []);

  const stats = [
    {
      title: 'Total Blogs',
      value: allData.blogs.length,
      icon: '📝',
      color: 'blue',
      trend: { type: 'up', value: 12 },
      description: 'Published articles'
    },
    {
      title: 'Total Projects',
      value: allData.projects.length,
      icon: '🎯',
      color: 'green',
      trend: { type: 'up', value: 8 },
      description: 'Active initiatives'
    },
    {
      title: 'Total Events',
      value: allData.events.length,
      icon: '📅',
      color: 'purple',
      trend: { type: 'up', value: 15 },
      description: 'Upcoming & past'
    },
    {
      title: 'Active Items',
      value: data.filter(item => item.status === 'active' || item.status === 'published').length,
      icon: '✅',
      color: 'orange',
      description: 'Live content'
    },
    {
      title: 'User Engagement',
      value: '87%',
      icon: '👥',
      color: 'teal',
      trend: { type: 'up', value: 5 },
      description: 'Monthly average'
    },
    {
      title: 'Recent Activity',
      value: '24',
      icon: '⚡',
      color: 'indigo',
      description: 'Updates today'
    }
  ];

  const chartData = data.slice(0, 5).map(item => ({
    name: item.title || item.name || 'Item',
    value: Math.floor(Math.random() * 100) + 1 // Placeholder for demo
  }));

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthed) {
      alert('Please log in to perform this action.');
      return;
    }
    try {
      if (editingItem) {
        const key = isAdmins ? editingItem.username || editingItem.id : editingItem.id;
        const updates = { ...formData };
        if (isAdmins) {
          if (!formData.password) delete updates.password; // leave password unchanged if not provided during edit
          delete updates.createdAt;
          delete updates.createdBy;
        }
        await handleUpdateItem(key, updates);
        setEditingItem(null);
      } else {
        const payload = {
          ...formData,
          ...(isAdmins ? {
            createdAt: new Date().toISOString(),
            createdBy: auth.currentUser?.username || 'system'
          } : {})
        };
        await handleAddItem(payload);
        setShowAddModal(false);
      }
      setFormData({});
    } catch (error) {
      console.error('Error submitting form:', error);
      // Handle error, maybe show message
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Update word count for content field
    if (name === 'content') {
      const words = value.trim().split(/\s+/).filter(word => word.length > 0);
      setWordCount(words.length);
    }
  };

  const renderForm = (item = {}) => (
    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
      {isAdmins && (
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password || ''}
            onChange={handleInputChange}
            required={!editingItem}
            placeholder={editingItem ? 'Leave blank to keep existing password' : 'Set admin password'}
            className="p-2 text-base border border-gray-300 rounded-lg transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 w-full"
          />
        </div>
      )}

      {columns.filter(col => !(isAdmins && (col.key === 'createdAt' || col.key === 'createdBy'))).map(col => (
        <div key={col.key}>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">{col.label}:</label>
          {col.key === 'tags' && dataType === 'blogs' ? (
            <div className="space-y-2">
              <div className="text-sm text-gray-600 mb-2">Select relevant tags:</div>
              <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-300 rounded-lg p-2">
                {availableTags.map((tag) => (
                  <label key={tag} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(formData[col.key] || item[col.key] || []).includes(tag)}
                      onChange={(e) => {
                        const currentTags = formData[col.key] || item[col.key] || [];
                        if (e.target.checked) {
                          setFormData((prev) => ({ ...prev, [col.key]: [...currentTags, tag] }));
                        } else {
                          setFormData((prev) => ({ ...prev, [col.key]: currentTags.filter(t => t !== tag) }));
                        }
                      }}
                      className="cursor-pointer"
                    />
                    <span className="text-sm">{tag.charAt(0).toUpperCase() + tag.slice(1)}</span>
                  </label>
                ))}
              </div>
            </div>
          ) : col.key === 'category' && dataType === 'news' ? (
            <select
              name={col.key}
              value={formData[col.key] || item[col.key] || ''}
              onChange={handleInputChange}
              className="p-2 text-base border border-gray-300 rounded-lg transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 w-full"
              required
            >
              <option value="">Select a category</option>
              {availableCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          ) : col.key === 'content' ? (
            <div>
              <textarea
                name={col.key}
                value={formData[col.key] || item[col.key] || ''}
                onChange={handleInputChange}
                placeholder={`Enter ${col.label.toLowerCase()} (Max 3000 words)`}
                className="p-3 text-base border border-gray-300 rounded-lg transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 w-full h-40 resize-vertical"
                maxLength={15000} // Approximate for 3000 words
                required
              />
              <div className="text-right text-sm text-gray-500 mt-1">
                {wordCount}/3000 words
              </div>
              {wordCount > 3000 && (
                <div className="text-red-500 text-sm mt-1">
                  Content exceeds 3000 words limit. Please shorten it.
                </div>
              )}
            </div>
          ) : (
            <input
              type={col.key === 'password' ? 'password' : (col.type || 'text')}
              name={col.key}
              value={formData[col.key] || item[col.key] || ''}
              onChange={handleInputChange}
              required={col.key !== 'password' || !editingItem}
              disabled={isAdmins && col.key === 'username' && !!editingItem}
              readOnly={isAdmins && col.key === 'username' && !!editingItem}
              className={`p-2 text-base border rounded-lg transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30 w-full ${
                isAdmins && col.key === 'username' && !!editingItem ? 'bg-gray-100 border-gray-200 text-gray-500' : 'border-gray-300'
              }`}
            />
          )}
        </div>
      ))}
      <div className="flex gap-4 mt-2">
        <button type="submit" className="bg-blue-500 text-white p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-blue-600">
          {editingItem ? 'Update' : 'Add'}
        </button>
        <button type="button" onClick={() => { setShowAddModal(false); setEditingItem(null); setFormData({}); }} className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300">
          Cancel
        </button>
      </div>
    </form>
  );

  const handleExport = (format) => {
    const filteredData = data;
    if (format === 'csv') {
      exportToCSV(filteredData, `${dataType}_${new Date().toISOString()}.csv`);
    } else if (format === 'json') {
      exportToJSON(filteredData, `${dataType}_${new Date().toISOString()}.json`);
    }
  };

  const renderTable = () => (
    <div className="max-h-[350px] overflow-y-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="p-2 px-3 text-sm border-b border-gray-200 text-left bg-gray-100 font-semibold cursor-pointer select-none">
              <input
                type="checkbox"
                checked={selectedItems.length === data.length && data.length > 0}
                onChange={handleSelectAll}
                className="cursor-pointer"
              />
            </th>
            {columns.map(col => (
              <th key={col.key} onClick={() => setSortBy(col.key)} className="p-2 px-3 text-sm border-b border-gray-200 text-left bg-gray-100 font-semibold cursor-pointer select-none">
                {col.label}
                {sortBy === col.key && (
                  <span>
                    {sortOrder === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                )}
              </th>
            ))}
            <th className="p-2 px-3 text-sm border-b border-gray-200 text-left bg-gray-100 font-semibold cursor-pointer select-none">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => {
            const rowKey = isAdmins ? (item.id || item.username) : item.id;
            const selectKey = rowKey;
            return (
            <tr key={rowKey} className="hover:bg-blue-50">
              <td className="p-2 px-3 text-sm border-b border-gray-200 text-left">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(selectKey)}
                  onChange={() => {
                    if (isAdmins && item.isDefault) return;
                    handleSelectItem(selectKey);
                  }}
                  disabled={isAdmins && item.isDefault}
                  className="cursor-pointer"
                />
              </td>
              {columns.map(col => (
                <td key={col.key} className="p-2 px-3 text-sm border-b border-gray-200 text-left">
                  {col.render ? col.render(item[col.key], item) : item[col.key]}
                </td>
              ))}
              <td className="p-2 px-3 text-sm border-b border-gray-200 text-left">
                <button
                    className="bg-blue-500 text-white p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-blue-600 mr-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => { if (!isAuthed) { alert('Please log in again to edit.'); return; } setEditingItem(item); }}
                    disabled={!isAuthed}
                    title={!isAuthed ? 'Log in to edit' : undefined}
                >
                  Edit
                </button>
                <button
                    className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={(!isAuthed) || (isAdmins && item.isDefault)}
                    title={!isAuthed ? 'Log in to delete' : (isAdmins && item.isDefault ? 'The initial admin cannot be deleted' : undefined)}
                  onClick={async () => {
                      if (!isAuthed) { alert('Please log in again to delete.'); return; }
                      if (isAdmins && item.isDefault) return;
                    try {
                      await handleDeleteItem(selectKey);
                    } catch (err) {
                      console.error('Delete failed', err);
                      alert(err?.message || 'Failed to delete admin');
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          )})}
        </tbody>
      </table>
    </div>
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;

  // Show overview section only for overview tab
  if (dataType === 'overview') {
    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Dashboard Overview</h2>
          <div className="flex gap-2">
            <button className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300 ml-2" onClick={refreshData}>
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Grid - 3 Column Layout */}
        <div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="mb-6">
          <div className="grid grid-cols-2 gap-4">
            <BarChartComponent
              data={chartData}
              dataKey="value"
              xAxisKey="name"
              title="Performance Metrics"
            />
            <PieChartComponent
              data={chartData}
              dataKey="value"
              nameKey="name"
              title="Category Distribution"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {showAddModal && (
        <div className="fixed inset-0 w-screen h-screen bg-gray-800/75 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="max-w-[600px] max-h-[80vh] w-[90%] bg-white rounded-xl p-6 overflow-y-auto shadow-2xl scale-95 transition-transform duration-200 z-50">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="m-0 text-xl font-bold text-blue-800">Add New {title}</h3>
              <button
                className="bg-none border-none text-2xl cursor-pointer text-gray-500 p-1 rounded hover:bg-gray-100 transition-colors duration-300"
                onClick={() => { setShowAddModal(false); setFormData({}); }}
              >
                ✕
              </button>
            </div>
            {renderForm()}
          </div>
        </div>
      )}

      {/* Password Reset Modal */}
      {showPasswordResetModal && (
        <div className="fixed inset-0 w-screen h-screen bg-gray-800/75 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="max-w-[400px] w-[90%] bg-white rounded-xl p-6 shadow-2xl scale-95 transition-transform duration-200 z-50">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="m-0 text-xl font-bold text-blue-800">Reset Password</h3>
              <button
                className="bg-none border-none text-2xl cursor-pointer text-gray-500 p-1 rounded hover:bg-gray-100 transition-colors duration-300"
                onClick={() => {
                  setShowPasswordResetModal(false);
                  setPasswordResetForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
                  setPasswordResetError('');
                }}
              >
                ✕
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setPasswordResetError('');
                if (passwordResetForm.newPassword !== passwordResetForm.confirmPassword) {
                  setPasswordResetError('New password and confirmation do not match.');
                  return;
                }
                const success = auth.updatePassword(passwordResetForm.oldPassword, passwordResetForm.newPassword);
                if (!success) {
                  setPasswordResetError('Old password is incorrect.');
                  return;
                }
                setShowPasswordResetModal(false);
                setPasswordResetForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
                alert('Password updated successfully.');
              }}
              className="flex flex-col gap-4"
            >
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Old Password:</label>
                <input
                  type="password"
                  name="oldPassword"
                  value={passwordResetForm.oldPassword}
                  onChange={(e) => setPasswordResetForm(prev => ({ ...prev, oldPassword: e.target.value }))}
                  required
                  className="p-2 text-base border border-gray-300 rounded-lg w-full focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">New Password:</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordResetForm.newPassword}
                  onChange={(e) => setPasswordResetForm(prev => ({ ...prev, newPassword: e.target.value }))}
                  required
                  className="p-2 text-base border border-gray-300 rounded-lg w-full focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Confirm New Password:</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordResetForm.confirmPassword}
                  onChange={(e) => setPasswordResetForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  required
                  className="p-2 text-base border border-gray-300 rounded-lg w-full focus:outline-none focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/30"
                />
              </div>
              {passwordResetError && (
                <div className="text-red-600 text-sm">{passwordResetError}</div>
              )}
              <div className="flex justify-end gap-4 mt-2">
                <button
                  type="submit"
                  className="bg-blue-500 text-white p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-blue-600"
                >
                  Update Password
                </button>
                <button
                  type="button"
                  className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300"
                  onClick={() => {
                    setShowPasswordResetModal(false);
                    setPasswordResetForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
                    setPasswordResetError('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingItem && (
        <div className="fixed inset-0 w-screen h-screen bg-gray-800/75 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="max-w-[600px] max-h-[80vh] w-[90%] bg-white rounded-xl p-6 overflow-y-auto shadow-2xl scale-95 transition-transform duration-200 z-50">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="m-0 text-xl font-bold text-blue-800">Edit {title}</h3>
              <button
                className="bg-none border-none text-2xl cursor-pointer text-gray-500 p-1 rounded hover:bg-gray-100 transition-colors duration-300"
                onClick={() => { setEditingItem(null); setFormData({}); }}
              >
                ✕
              </button>
            </div>
            {renderForm(editingItem)}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{title} Management</h2>
        <div className="flex gap-2">
          <button
            className="bg-blue-500 text-white p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => isAuthed && setShowAddModal(true)}
            disabled={!isAuthed}
            title={!isAuthed ? 'Log in to add items' : undefined}
          >
            {isAdmins ? 'Add Admin' : 'Add New'}
          </button>
          {dataType !== 'overview' && (
            <button
              className="bg-green-500 text-white p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-green-600 ml-2 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => isAuthed && setShowPasswordResetModal(true)}
              disabled={!isAuthed}
              title={!isAuthed ? 'Log in to reset passwords' : undefined}
            >
              Reset Password
            </button>
          )}
          <button
            className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300 ml-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => isAuthed && handleExport('csv')}
            disabled={!isAuthed}
            title={!isAuthed ? 'Log in to export' : undefined}
          >
            Export CSV
          </button>
          <button
            className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300 ml-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => isAuthed && handleExport('json')}
            disabled={!isAuthed}
            title={!isAuthed ? 'Log in to export' : undefined}
          >
            Export JSON
          </button>
          <button
            className="bg-gray-200 text-gray-700 p-2 px-4 rounded-lg font-semibold border-none cursor-pointer transition-colors duration-300 hover:bg-gray-300 ml-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => isAuthed && refreshData()}
            disabled={!isAuthed}
            title={!isAuthed ? 'Log in to refresh' : undefined}
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="mt-4">
        <SearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          categories={['all', 'published', 'draft', 'archived']}
        />

        {isAuthed && selectedItems.length > 0 && (
          <BulkActions
            selectedCount={selectedItems.length}
            onDelete={handleBulkDelete}
            onUpdate={handleBulkUpdate}
          />
        )}

        {renderTable()}
      </div>
    </div>
  );
};
