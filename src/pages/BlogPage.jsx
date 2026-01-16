import React, { useState, useEffect } from 'react';
import BlogPostCard from '../components/BlogPostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBoundary from '../components/ErrorBoundary';
import DataService from '../services/DataService';
import LatestNews from '../components/LatestNews';

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);

  // Get unique tags from all posts
  const allTags = [...new Set(posts.flatMap(post => post.tags || []))];

  // Filter posts based on selected tags
  const filteredPosts = selectedTags.length === 0 ? posts : posts.filter(post => post.tags && selectedTags.some(tag => post.tags.includes(tag)));

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const dataService = new DataService();
        const blogData = await dataService.getBlogs();
        setPosts(blogData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();

    // Listen for data updates from admin dashboard
    const handleDataUpdate = (event) => {
      if (event.detail.dataType === 'blogs') {
        fetchBlogs();
      }
    };

    window.addEventListener('dataUpdate', handleDataUpdate);

    return () => {
      window.removeEventListener('dataUpdate', handleDataUpdate);
    };
  }, []);

  if (loading) {
    return (
      <div className="py-20 bg-white dark:bg-gray-900">
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Blogs</h2>
          <p className="text-gray-600 dark:text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Our Blog
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Stay updated with our latest news, stories, and initiatives.
          </p>
        </div>

        {/* Tag Filter */}
        <div className="mt-8 flex justify-center">
          <div className="w-full max-w-2xl">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter by Tags (Select multiple):
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-4 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-800">
              {allTags.map((tag) => (
                <label key={tag} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedTags.includes(tag)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTags([...selectedTags, tag]);
                      } else {
                        setSelectedTags(selectedTags.filter(t => t !== tag));
                      }
                    }}
                    className="cursor-pointer"
                  />
                  <span className="text-sm">{tag.charAt(0).toUpperCase() + tag.slice(1)}</span>
                </label>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <button
                onClick={() => setSelectedTags([])}
                className="mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>

        <LatestNews />

        <div className="mt-12 max-w-lg mx-auto grid gap-5 lg:grid-cols-4 lg:max-w-none">
          {filteredPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
