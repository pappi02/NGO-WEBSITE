import React from 'react';

const HeroBanner = ({ title, subtitle, backgroundImage, children }) => {
  return (
    <div className="relative h-96 bg-gray-900">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>
      
      <div className="relative z-10 flex items-center justify-center h-full text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            {subtitle}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
