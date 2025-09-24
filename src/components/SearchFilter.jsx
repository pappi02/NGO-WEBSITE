import React from 'react';

export const SearchFilter = ({
  searchTerm,
  onSearchChange,
  filterCategory,
  onFilterChange,
  sortBy,
  onSortChange,
  sortOrder,
  onSortOrderChange,
  availableCategories = []
}) => {
  return (
    <div className="search-filter-container">
      <div className="search-section">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-section">
        <select
          value={filterCategory}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {availableCategories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="sort-section">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          <option value="created">Date Created</option>
          <option value="updated">Date Updated</option>
          <option value="title">Title</option>
          <option value="status">Status</option>
        </select>

        <button
          className="sort-order-btn"
          onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
        >
          {sortOrder === 'asc' ? '↑' : '↓'}
        </button>
      </div>
    </div>
  );
};


export default SearchFilter;