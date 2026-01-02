import { useState, useEffect, useCallback } from 'react';
import DataService from '../services/DataService';

export const useAdminData = (dataType, onActivity) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('created');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedItems, setSelectedItems] = useState([]);

  const dataService = new DataService();

  // Helper function to save data to localStorage
  const saveToLocalStorage = (dataType, data) => {
    try {
      localStorage.setItem(`admin_${dataType}`, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  };

  // Helper function to load data from localStorage
  const loadFromLocalStorage = (dataType) => {
    try {
      const stored = localStorage.getItem(`admin_${dataType}`);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Error loading from localStorage:', e);
      return null;
    }
  };

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // First check if data exists in localStorage
      const storedData = loadFromLocalStorage(dataType);
      if (storedData && storedData.length > 0) {
        setData(storedData);
        setLoading(false);
        return;
      }

      let result;
      switch (dataType) {
        case 'blogs':
          result = await dataService.getBlogs();
          break;
        case 'projects':
          result = await dataService.getProjects();
          break;
        case 'events':
          result = await dataService.getEvents();
          break;
        case 'staff':
          result = await dataService.getStaff();
          break;
        case 'news':
          result = await dataService.getNews();
          break;
        case 'donations':
          result = []; // Placeholder - getDonations not implemented in DataService
          break;
        case 'overview':
          result = []; // No data needed for overview tab
          break;
        default:
          result = [];
      }

      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [dataType]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredAndSortedData = useCallback(() => {
    let filtered = [...data];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(item => 
        Object.values(item).some(value => 
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply category filter
    if (filterCategory !== 'all') {
      filtered = filtered.filter(item => 
        item.category === filterCategory || item.type === filterCategory
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [data, searchTerm, filterCategory, sortBy, sortOrder]);

  const handleSelectItem = (id) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === filteredAndSortedData().length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredAndSortedData().map(item => item.id));
    }
  };

  const handleBulkDelete = async () => {
    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setData(prev => prev.filter(item => !selectedItems.includes(item.id)));
      setSelectedItems([]);
      
      // In real app, call API to delete items
      // await DataService.bulkDelete(dataType, selectedItems);
    } catch (err) {
      setError(err.message || 'Failed to delete items');
    } finally {
      setLoading(false);
    }
  };

  const handleBulkUpdate = async (updates) => {
    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setData(prev => prev.map(item => 
        selectedItems.includes(item.id) 
          ? { ...item, ...updates }
          : item
      ));
      setSelectedItems([]);
      
      // In real app, call API to update items
      // await DataService.bulkUpdate(dataType, selectedItems, updates);
    } catch (err) {
      setError(err.message || 'Failed to update items');
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (newItem) => {
    try {
      setLoading(true);
      
      const itemWithId = {
        ...newItem,
        id: Date.now().toString(),
        created: new Date().toISOString()
      };
      
      const updatedData = [itemWithId, ...data];
      setData(updatedData);
      saveToLocalStorage(dataType, updatedData);
      
      // Trigger activity notification
      if (onActivity) {
        onActivity('added', dataType, newItem.title || newItem.name || 'item');
      }
    } catch (err) {
      setError(err.message || 'Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateItem = async (id, updates) => {
    try {
      setLoading(true);
      
      const updatedData = data.map(item => 
        item.id === id ? { ...item, ...updates } : item
      );
      setData(updatedData);
      saveToLocalStorage(dataType, updatedData);
      
      // Trigger activity notification
      if (onActivity) {
        const item = data.find(item => item.id === id);
        onActivity('updated', dataType, item?.title || item?.name || 'item');
      }
    } catch (err) {
      setError(err.message || 'Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      setLoading(true);
      
      const item = data.find(item => item.id === id);
      const updatedData = data.filter(item => item.id !== id);
      setData(updatedData);
      saveToLocalStorage(dataType, updatedData);
      
      // Trigger activity notification
      if (onActivity) {
        onActivity('deleted', dataType, item?.title || item?.name || 'item');
      }
    } catch (err) {
      setError(err.message || 'Failed to delete item');
    } finally {
      setLoading(false);
    }
  };

  const refreshData = () => {
    loadData();
  };

  return {
    data: filteredAndSortedData(),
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
    handleAddItem,
    handleUpdateItem,
    handleDeleteItem,
    refreshData
  };
};


export default useAdminData;
