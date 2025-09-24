import React from 'react';

const StatsCard = ({ title, value, icon, color = 'blue', trend, description }) => {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-500 to-blue-700 shadow-blue-200',
    green: 'bg-gradient-to-br from-green-500 to-green-700 shadow-green-200',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-700 shadow-purple-200',
    orange: 'bg-gradient-to-br from-orange-500 to-orange-700 shadow-orange-200',
    red: 'bg-gradient-to-br from-red-500 to-red-700 shadow-red-200',
    teal: 'bg-gradient-to-br from-teal-500 to-teal-700 shadow-teal-200',
    indigo: 'bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-indigo-200'
  };

  return (
    <div className="stats-card-modern bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
          {description && (
            <p className="text-xs text-gray-600 mb-2">{description}</p>
          )}
          {trend && (
            <div className={`inline-flex items-center text-xs font-medium px-2 py-1 rounded-full ${
              trend.type === 'up'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              <span className="mr-1">{trend.type === 'up' ? '↗' : '↘'}</span>
              {trend.value}% from last month
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${colorClasses[color]} text-white shadow-lg`}>
          <span className="text-lg">{icon}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
