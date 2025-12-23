import React, { useState } from 'react';
import apiService from '../services/apiService';
import './OrderList.css';

const OrderList = ({ orders, onRefresh, regularBill, discountedBill, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState(null);
  const [editedOrderName, setEditedOrderName] = useState('');
  const [editedPrice, setEditedPrice] = useState('');
  const [editedIsDiscounted, setEditedIsDiscounted] = useState(false);

  const handleEdit = (order) => {
    setEditingId(order.id);
    setEditedOrderName(order.orderName);
    setEditedPrice(order.price);
    setEditedIsDiscounted(order.discounted);
  };

  const handleSave = async (id) => {
    const updatedOrder = {
      orderName: editedOrderName,
      price: parseFloat(editedPrice),
      discounted: editedIsDiscounted,
    };
    onUpdate(id, updatedOrder); // Call the onUpdate handler from LandingPage
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      onDelete(id); // Call the onDelete handler from LandingPage
    }
  };

  return (
    <div className="order-list-container">
      <h3>Attending Clerk: Abu Hasif</h3>
      <table className="order-table">
        <thead>
          <tr>
            <th>Order Name</th>
            <th>Price</th>
            <th>Promo</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              {editingId === order.id ? (
                <>
                  <td>
                    <input
                      type="text"
                      value={editedOrderName}
                      onChange={(e) => setEditedOrderName(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="0.01"
                      value={editedPrice}
                      onChange={(e) => setEditedPrice(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={editedIsDiscounted}
                      onChange={(e) => setEditedIsDiscounted(e.target.checked)}
                    />
                  </td>
                  <td>
                    <button className="action-button save-button" onClick={() => handleSave(order.id)}>Save</button>
                    <button className="action-button cancel-button" onClick={handleCancel}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{order.orderName}</td>
                  <td>RM {order.price.toFixed(2)}</td>
                  <td>{order.discounted ? 'Yes' : 'No'}</td>
                  <td>
                    <button className="action-button edit-button" onClick={() => handleEdit(order)}>Update</button>
                    <button className="action-button delete-button" onClick={() => handleDelete(order.id)}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
          <tr>
            <td colSpan="4" className="bill-row">
              Total Regular Bill: RM {regularBill.toFixed(2)}
            </td>
          </tr>
          <tr>
            <td colSpan="4" className="bill-row">
              Total Discounted Bill: RM {discountedBill.toFixed(2)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;
