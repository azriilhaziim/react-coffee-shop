import axios from 'axios';

const API_BASE_URL = 'http://localhost:8087/kopeetearia.api/api/orders';

const apiService = {
  // Retrieve a list of all orders 
  getOrders: () => {
    return axios.get(API_BASE_URL);
  },

  // Add a new order 
  addOrder: (orderData) => {
    return axios.post(API_BASE_URL, orderData);
  },

  // Update an existing order 
  updateOrder: (id, orderData) => {
    return axios.put(`${API_BASE_URL}/${id}`, orderData);
  },

  // Delete an order 
  deleteOrder: (id) => {
    return axios.delete(`${API_BASE_URL}/${id}`);
  },

  // Get total regular bill 
  getRegularBillTotal: () => {
    return axios.get(`${API_BASE_URL}/bill/regular`);
  },

  // Get total discounted bill 
  getDiscountedBillTotal: () => {
    return axios.get(`${API_BASE_URL}/bill/discounted`);
  },
};

export default apiService;