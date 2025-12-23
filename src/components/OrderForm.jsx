import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import './OrderForm.css';

const OrderForm = ({ onSave }) => {
  const [orderName, setOrderName] = useState('');
  const [price, setPrice] = useState('');
  const [isDiscounted, setIsDiscounted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const orderData = { orderName, price: parseFloat(price), discounted: isDiscounted };
    onSave(orderData); // Call the onSave handler from LandingPage
    setOrderName('');
    setPrice('');
    setIsDiscounted(false);
  };

  return (
    <form onSubmit={handleSubmit} className="order-form">
      <div className="form-table">
        <div className="table-header-row">
          <div className="table-header-cell">Order Name</div>
          <div className="table-header-cell">Price</div>
          <div className="table-header-cell">Promo</div>
          <div className="table-header-cell">Action</div>
        </div>
        <div className="form-row">
          <div className="form-cell">
            <input
              type="text"
              value={orderName}
              onChange={(e) => setOrderName(e.target.value)}
              required
            />
          </div>
          <div className="form-cell">
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          <div className="form-cell">
            <input
              type="checkbox"
              checked={isDiscounted}
              onChange={(e) => setIsDiscounted(e.target.checked)}
            />
          </div>
          <div className="form-cell">
            <button type="submit" className="button primary">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default OrderForm;