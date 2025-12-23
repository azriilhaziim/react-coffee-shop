import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import PromoBanner from '../components/PromoBanner';
import Footer from '../components/Footer';
import MessageBanner from '../components/MessageBanner';
import OrderForm from '../components/OrderForm';
import OrderList from '../components/OrderList';
import apiService from '../services/apiService';
import menuImage from '../assets/menu.png';
import './LandingPage.css';

const LandingPage = () => {
  const [orders, setOrders] = useState([]);
  const [regularBill, setRegularBill] = useState(0);
  const [discountedBill, setDiscountedBill] = useState(0);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const clearMessage = () => {
    setMessage('');
    setMessageType('');
  };

  const fetchOrders = async () => {
    try {
      const response = await apiService.getOrders();
      setOrders(response.data);
      fetchBills();
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      setMessage('Cannot load details. Something went wrong.');
      setMessageType('error');
    }
  };

  const fetchBills = async () => {
    try {
      const regularResponse = await apiService.getRegularBillTotal();
      const discountedResponse = await apiService.getDiscountedBillTotal();
      setRegularBill(regularResponse.data);
      setDiscountedBill(discountedResponse.data);
    } catch (error) {
      console.error('Failed to fetch bills:', error);
      setMessage('Cannot load details. Something went wrong.');
      setMessageType('error');
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSave = async (orderData) => {
    try {
      await apiService.addOrder(orderData);
      setMessage('Order added successfully!');
      setMessageType('success');
      fetchOrders();
    } catch (error) {
      console.error('Failed to add order:', error);
      setMessage('Unable to add order.');
      setMessageType('error');
    }
  };

  const handleUpdate = async (id, updatedOrder) => {
    try {
      await apiService.updateOrder(id, updatedOrder);
      setMessage('Order updated successfully!');
      setMessageType('success');
      fetchOrders();
    } catch (error) {
      console.error('Failed to update order:', error);
      setMessage('Unable to update order.');
      setMessageType('error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiService.deleteOrder(id);
      setMessage('Order deleted successfully!');
      setMessageType('success');
      fetchOrders();
    } catch (error) {
      console.error('Failed to delete order:', error);
      setMessage('Unable to delete order.');
      setMessageType('error');
    }
  };

  return (
    <div className="landing-page">
      <Header />
      <PromoBanner />
      <MessageBanner message={message} type={messageType} onClose={clearMessage} />
      <div className="main-container">
        <div className="left-column">
          <img src={menuImage} alt="KopeeTearia Menu" className="menu-image" />
        </div>
        <div className="right-column-container">
          <div className="form-section">
            <OrderForm onSave={handleSave} />
          </div>
          <div className="list-section">
            <OrderList
              orders={orders}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onRefresh={fetchOrders}
              regularBill={regularBill}
              discountedBill={discountedBill}
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LandingPage;
