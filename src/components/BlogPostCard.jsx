import React from 'react';
import { Link } from 'react-router-dom';

const BlogPostCard = ({ post }) => {
  return (
    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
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
          <Link to={`/blog/${post.id}`} className="block mt-2">
            <p className="text-xl font-semibold text-gray-900 dark:text-white">{post.title}</p>
          </Link>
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
              <span>{post.readingTime} read</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostCard;
