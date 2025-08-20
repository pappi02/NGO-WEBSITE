import React from 'react';

export const BulkActions = ({
  selectedItems,
  onBulkDelete,
  onBulkUpdate,
  onExportCSV,
  onExportJSON,
  onImageUpload
}) => {
  const hasSelectedItems = selectedItems.length > 0;

  return (
    <div className="bulk-actions-container">
      <div className="bulk-actions-left">
        {hasSelectedItems && (
          <span className="selection-count">
            {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''} selected
          </span>
        )}
      </div>

      <div className="bulk-actions-right">
        {hasSelectedItems && (
          <>
            <button
              className="bulk-btn danger-btn"
              onClick={onBulkDelete}
              disabled={!hasSelectedItems}
            >
              Delete Selected
            </button>
            <button
              className="bulk-btn update-btn"
              onClick={onBulkUpdate}
              disabled={!hasSelectedItems}
            >
              Update Selected
            </button>
          </>
        )}
        
        <button
          className="bulk-btn export-btn"
          onClick={onExportCSV}
        >
          Export CSV
        </button>
        
        <button
          className="bulk-btn export-btn"
          onClick={onExportJSON}
        >
          Export JSON
        </button>
        
        <button
          className="bulk-btn upload-btn"
          onClick={onImageUpload}
        >
          Upload Images
        </button>
      </div>
    </div>
  );
};

export default BulkActions;