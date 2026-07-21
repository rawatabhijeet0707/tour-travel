import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user]);

  const fetchCart = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const res = await api.get(`/cart/${user.id}`);
      setCartItems(res.data.data || []);
      
      // Calculate total
      const total = res.data.data.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      setCartTotal(total);
      setCartCount(res.data.data.length);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (itemData) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    try {
      const res = await api.post('/cart', {
        userId: user.id,
        ...itemData
      });
      toast.success('Added to cart');
      fetchCart();
      return res.data;
    } catch (error) {
      toast.error('Failed to add to cart');
      console.error('Add to cart error:', error);
    }
  };

  const updateCartItem = async (cartItemId, updates) => {
    try {
      await api.put(`/cart/${cartItemId}`, updates);
      toast.success('Cart updated');
      fetchCart();
    } catch (error) {
      toast.error('Failed to update cart');
      console.error('Update cart error:', error);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await api.delete(`/cart/${cartItemId}`);
      toast.success('Removed from cart');
      fetchCart();
    } catch (error) {
      toast.error('Failed to remove from cart');
      console.error('Remove from cart error:', error);
    }
  };

  const clearCart = async () => {
    if (!user) return;
    
    try {
      await api.delete(`/cart/clear/${user.id}`);
      toast.success('Cart cleared');
      setCartItems([]);
      setCartTotal(0);
      setCartCount(0);
    } catch (error) {
      toast.error('Failed to clear cart');
      console.error('Clear cart error:', error);
    }
  };

  const processCartPayment = async (paymentData) => {
    try {
      const res = await api.post('/payments/process-cart-payment', paymentData);
      toast.success('Payment processed successfully');
      clearCart();
      return res.data;
    } catch (error) {
      toast.error('Payment processing failed');
      console.error('Cart payment error:', error);
      throw error;
    }
  };

  const createCartOrder = async () => {
    if (!user) return null;
    
    try {
      const res = await api.post('/payments/razorpay/create-cart-order');
      return res.data;
    } catch (error) {
      toast.error('Failed to create order');
      console.error('Create cart order error:', error);
      throw error;
    }
  };

  const value = {
    cartItems,
    cartTotal,
    cartCount,
    loading,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    processCartPayment,
    createCartOrder
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
