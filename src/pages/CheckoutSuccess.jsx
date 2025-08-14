import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, ShoppingBag, Home } from 'lucide-react';

const SuccessPage = () => {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="success-page">
      <div className="success-container">
        <CheckCircle size={64} className="success-icon" />
        <h2>Payment Successful!</h2>
        <p>Thank you for your purchase</p>
        
        {order && (
          <div className="order-details">
            <p>Order ID: {order._id}</p>
            <p>Total: ${order.totalAmount.toFixed(2)}</p>
          </div>
        )}

        <div className="action-buttons">
          <Link to="/orders" className="view-orders">
            <ShoppingBag size={18} /> View Orders
          </Link>
          <Link to="/" className="home-button">
            <Home size={18} /> Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;