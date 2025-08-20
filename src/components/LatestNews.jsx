import React from 'react';
import { Link } from 'react-router-dom';

const LatestNews = () => {
  const newsArticles = [
    {
      id: 1,
      title: "Foundation Launches New Education Initiative in Kakamega County",
      excerpt: "Our latest education program aims to support 1,000 vulnerable children with school supplies, uniforms, and mentorship programs.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Education",
      date: "2024-01-15",
      readTime: "3 min read",
      author: "Mary Nyangweso Foundation",
      featured: true
    },
    {
      id: 2,
      title: "Mobile Healthcare Clinic Reaches Remote Communities",
      excerpt: "Our mobile clinic has successfully provided medical care to over 500 patients in underserved areas this month.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Healthcare",
      date: "2024-01-12",
      readTime: "4 min read",
      author: "Dr. James Kiprop",
      featured: false
    },
    {
      id: 3,
      title: "Women Empowerment Program Celebrates 100th Graduate",
      excerpt: "The program has successfully trained and supported 100 women in starting their own businesses and achieving financial independence.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Empowerment",
      date: "2024-01-10",
      readTime: "5 min read",
      author: "Grace Wanjiku",
      featured: false
    },
    {
      id: 4,
      title: "Foundation Receives Recognition for Transparency",
      excerpt: "We are proud to announce that our foundation has been recognized for maintaining the highest standards of transparency and accountability.",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Awards",
      date: "2024-01-08",
      readTime: "2 min read",
      author: "Foundation Team",
      featured: false
    }
  ];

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
      'Awards': 'from-yellow-500 to-yellow-600'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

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
                      {article.excerpt}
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
                    <Link
                      to="/blog"
                      className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      <span>Read Full Article</span>
                      <i className="i-fa6-solid-arrow-right text-xs"></i>
                    </Link>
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
              className="group bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden"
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
                  {article.excerpt}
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
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1 text-primary hover:text-primary/80 text-sm font-semibold transition-colors duration-300"
                >
                  <span>Read More</span>
                  <i className="i-fa6-solid-arrow-right text-xs"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span>View All News</span>
            <i className="i-fa6-solid-arrow-right text-xs"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

