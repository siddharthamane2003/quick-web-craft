import React from 'react';
import '../index.css';

const CodePreviewModal = ({ code, onClose }) => {
  const handleCopyCode = () => {
    // Copy the code to clipboard
    navigator.clipboard.writeText(code).then(() => {
      alert('Code copied to clipboard!');
    }).catch((error) => {
      alert('Failed to copy code: ', error);
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <h2 className="modal-title">Page Code</h2>
        <pre className="code-container">
          <code>{code}</code>
        </pre>
        <button className="copy-code-btn" onClick={handleCopyCode}>
          Copy Code
        </button>
      </div>
    </div>
  );
};

export default CodePreviewModal;
