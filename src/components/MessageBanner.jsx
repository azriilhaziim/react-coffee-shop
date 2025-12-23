import React from 'react';
import './MessageBanner.css';

const MessageBanner = ({ message, type, onClose }) => {
  if (!message) {
    return null; 
  }

  return (
    <div className={`message-banner ${type}`}>
      <p>{message}</p>
      <button onClick={onClose} className="close-button">X</button>
    </div>
  );
};

export default MessageBanner;