import React, { useState } from 'react';

const BlogPostCard = ({ post }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="flex flex-col rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300" onClick={openModal}>
        <div className="flex-shrink-0">
          <img className="h-48 w-full object-cover" src={post.image} alt={post.title} />
        </div>
        <div className="flex-1 bg-white dark:bg-gray-800 p-6 flex flex-col justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-primary">
              <span className="hover:underline">
                {post.category}
              </span>
            </p>
            <p className="text-xl font-semibold text-gray-900 dark:text-white mt-2">{post.title}</p>
            <p className="mt-3 text-base text-gray-500 dark:text-gray-400">{post.excerpt}</p>
          </div>
          <div className="mt-6 flex items-center">
            <div className="flex-shrink-0">
              <span className="sr-only">{post.author}</span>
              <img className="h-10 w-10 rounded-full" src={post.authorImage} alt={post.author} />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {post.author}
              </p>
              <div className="flex space-x-1 text-sm text-gray-500 dark:text-gray-400">
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
                <span aria-hidden="true">&middot;</span>
                <span>{post.readTime} read</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="inline-block bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold mb-2">
                    {post.category}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{post.title}</h2>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
                >
                  <i className="i-fa6-solid-x text-2xl"></i>
                </button>
              </div>
              <img className="w-full h-64 object-cover rounded-lg mb-4" src={post.image} alt={post.title} />
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line">{post.content}</p>
              </div>
              <div className="mt-6 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <img className="h-8 w-8 rounded-full mr-3" src={post.authorImage} alt={post.author} />
                <span>By {post.author}</span>
                <span className="mx-2">•</span>
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
                <span className="mx-2">•</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BlogPostCard;
