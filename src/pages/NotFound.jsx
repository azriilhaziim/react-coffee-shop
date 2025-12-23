import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PromoBanner from '../components/PromoBanner';
import Footer from '../components/Footer';
import MessageBanner from '../components/MessageBanner';
import './NotFound.css';

const NotFound = () => {
      const [message, setMessage] = useState('');
      const [messageType, setMessageType] = useState('');
       
    const clearMessage = () => {
    setMessage('');
    setMessageType('');
  };
  return (
    <div className="not-found-container">
        <Header/>
        <PromoBanner/>
        <MessageBanner message={message} type={messageType} onClose={clearMessage} />
      <h1>404 Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="home-link">
        Go back to the Landing Page
      </Link>
      <Footer/>
    </div>
  );
};

export default NotFound;