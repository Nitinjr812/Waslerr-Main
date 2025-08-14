import React, { useState } from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const PayPalCheckout = ({ total }) => {
  const { cartItems, clearCart } = useCart();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const createOrder = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/payment/create-paypal-order`,
        {
          items: cartItems,
          total: total
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      return response.data.orderID;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const onApprove = async (data, actions) => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/payment/capture-paypal-order`,
        { orderID: data.orderID },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      // Clear cart on successful payment
      await clearCart();
      
      // Redirect to success page
      navigate('/checkout/success', { state: { order: response.data.order } });
      
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paypal-checkout">
      {error && <div className="alert alert-danger">{error}</div>}
      
      <PayPalScriptProvider 
        options={{ 
          "client-id": process.env.REACT_APP_PAYPAL_CLIENT_ID,
          currency: "USD",
          "disable-funding": "credit,card"
        }}
      >
        <PayPalButtons
          style={{ 
            layout: 'vertical',
            color: 'gold',
            shape: 'rect',
            label: 'paypal'
          }}
          disabled={loading}
          createOrder={createOrder}
          onApprove={onApprove}
          onError={(err) => {
            setError(err.message || 'Payment error occurred');
          }}
        />
      </PayPalScriptProvider>
    </div>
  );
};

export default PayPalCheckout;