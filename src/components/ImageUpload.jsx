import React, { useState } from 'react';

export const ImageUpload = ({ onClose, onUploadComplete }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState([]);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    const progress = {};
    const urls = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      progress[file.name] = 0;

      try {
        // Simulate upload progress
        for (let progressValue = 0; progressValue <= 100; progressValue += 10) {
          await new Promise(resolve => setTimeout(resolve, 100));
          progress[file.name] = progressValue;
          setUploadProgress({ ...progress });
        }

        // Simulate successful upload and get URL
        const mockUrl = `/uploads/${Date.now()}-${file.name}`;
        urls.push(mockUrl);
        
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }

    setUploadedUrls(urls);
    setIsUploading(false);
    
    if (onUploadComplete) {
      onUploadComplete(urls);
    }
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="image-upload-overlay">
      <div className="image-upload-modal">
        <div className="modal-header">
          <h3>Upload Images</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="file-input-container">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="file-input"
              disabled={isUploading}
            />
            <label className="file-input-label">
              Choose Images
            </label>
          </div>

          {selectedFiles.length > 0 && (
            <div className="selected-files">
              <h4>Selected Files:</h4>
              {selectedFiles.map((file, index) => (
                <div key={index} className="file-item">
                  <span>{file.name}</span>
                  <button 
                    className="remove-btn"
                    onClick={() => handleRemoveFile(index)}
                    disabled={isUploading}
                  >
                    Remove
                  </button>
                  {isUploading && uploadProgress[file.name] && (
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${uploadProgress[file.name]}%` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {uploadedUrls.length > 0 && (
            <div className="uploaded-urls">
              <h4>Uploaded URLs:</h4>
              {uploadedUrls.map((url, index) => (
                <div key={index} className="url-item">
                  <input 
                    type="text" 
                    value={url} 
                    readOnly 
                    className="url-input"
                  />
                  <button 
                    className="copy-btn"
                    onClick={() => navigator.clipboard.writeText(url)}
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button 
            className="btn secondary-btn"
            onClick={onClose}
            disabled={isUploading}
          >
            Cancel
          </button>
          <button 
            className="btn primary-btn"
            onClick={handleUpload}
            disabled={selectedFiles.length === 0 || isUploading}
          >
            {isUploading ? 'Uploading...' : 'Upload Images'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;