import axios from 'axios';

const paymentApi = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payment`,
});

paymentApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const createRazorpayOrder = async (amount, currency = 'INR') => {
  try {
    const response = await paymentApi.post('/razorpay/create-order', {
      amount: amount * 100,
      currency
    });
    return response.data;
  } catch (error) {
    console.error('Razorpay order error:', error);
    throw error;
  }
};

export const createPayUOrder = async (amount, productInfo, firstName, email, phone) => {
  try {
    const response = await paymentApi.post('/payu/create-order', {
      amount,
      productInfo,
      firstName,
      email,
      phone
    });
    return response.data;
  } catch (error) {
    console.error('PayU order error:', error);
    throw error;
  }
};

export const verifyPayment = async (paymentData) => {
  try {
    const response = await paymentApi.post('/verify', paymentData);
    return response.data;
  } catch (error) {
    console.error('Payment verify error:', error);
    throw error;
  }
};