import React, { useState, useEffect } from 'react';
import DataService from '../services/DataService';

const LatestNews = () => {
  const [newsArticles, setNewsArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const dataService = new DataService();
    const loadNews = async () => {
      try {
        const news = await dataService.getNews();
        // Sort by date descending
        const sortedNews = news.sort((a, b) => new Date(b.date) - new Date(a.date));
        setNewsArticles(sortedNews);
      } catch (error) {
        console.error('Error loading news:', error);
      } finally {
        setLoading(false);
      }
    };

    loadNews();

    // Listen for data updates from admin dashboard
    const handleDataUpdate = (event) => {
      if (event.detail.dataType === 'news') {
        loadNews();
      }
    };

    window.addEventListener('dataUpdate', handleDataUpdate);

    return () => {
      window.removeEventListener('dataUpdate', handleDataUpdate);
    };
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Education': 'from-blue-500 to-blue-600',
      'Healthcare': 'from-green-500 to-green-600',
      'Empowerment': 'from-purple-500 to-purple-600',
      'Awards': 'from-yellow-500 to-yellow-600',
      'Partnerships': 'from-indigo-500 to-indigo-600',
      'Events': 'from-pink-500 to-pink-600',
      'Youth': 'from-teal-500 to-teal-600',
      'Volunteers': 'from-orange-500 to-orange-600',
      'Fundraising': 'from-red-500 to-red-600'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const openModal = (article) => {
    setSelectedArticle(article);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedArticle(null);
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Loading latest news...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 shadow-lg">
            <i className="i-fa6-solid-newspaper text-xl text-white"></i>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest News & Updates
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Stay informed about our latest initiatives and success stories across Kenya.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Featured Article */}
        <div className="mb-8">
          {newsArticles.filter(article => article.featured).map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="relative h-48 md:h-full">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`bg-gradient-to-r ${getCategoryColor(article.category)} text-white px-2 py-1 rounded-full text-xs font-semibold`}>
                        {article.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-2 py-1 rounded-full text-xs font-semibold">
                        Featured
                      </span>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 p-6">
                  <div className="h-full flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4 text-sm">
                      {truncateContent(article.content, 200)}
                    </p>
                    <div className="flex items-center gap-3 mb-4 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <i className="i-fa6-solid-calendar"></i>
                        {formatDate(article.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="i-fa6-solid-clock"></i>
                        {article.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="i-fa6-solid-user"></i>
                        {article.author}
                      </span>
                    </div>
                    <button
                      onClick={() => openModal(article)}
                      className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      <span>Read Full Article</span>
                      <i className="i-fa6-solid-arrow-right text-xs"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {newsArticles.filter(article => !article.featured).map((article) => (
            <div
              key={article.id}
              className="group bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden cursor-pointer"
              onClick={() => openModal(article)}
            >
              {/* Image */}
              <div className="relative h-32 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-2 left-2">
                  <span className={`bg-gradient-to-r ${getCategoryColor(article.category)} text-white px-2 py-1 rounded-full text-xs font-semibold`}>
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors duration-300 leading-tight">
                  {article.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3 line-clamp-2">
                  {truncateContent(article.content)}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-3 mb-3 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <i className="i-fa6-solid-calendar"></i>
                    {formatDate(article.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="i-fa6-solid-clock"></i>
                    {article.readTime}
                  </span>
                </div>

                {/* Read More Button */}
                <button
                  onClick={() => openModal(article)}
                  className="inline-flex items-center gap-1 text-primary hover:text-primary/80 text-sm font-semibold transition-colors duration-300"
                >
                  <span>Read More</span>
                  <i className="i-fa6-solid-arrow-right text-xs"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button
            onClick={() => window.location.href = '/blog'}
            className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span>View All News</span>
            <i className="i-fa6-solid-arrow-right text-xs"></i>
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-block bg-gradient-to-r ${getCategoryColor(selectedArticle.category)} text-white px-2 py-1 rounded-full text-xs font-semibold mb-2`}>
                    {selectedArticle.category}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedArticle.title}</h2>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
                >
                  <i className="i-fa6-solid-x text-2xl"></i>
                </button>
              </div>
              <img className="w-full h-64 object-cover rounded-lg mb-4" src={selectedArticle.image} alt={selectedArticle.title} />
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line">{selectedArticle.content}</p>
              </div>
              <div className="mt-6 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span>By {selectedArticle.author}</span>
                <span className="mx-2">•</span>
                <time dateTime={selectedArticle.date}>{formatDate(selectedArticle.date)}</time>
                <span className="mx-2">•</span>
                <span>{selectedArticle.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LatestNews;

