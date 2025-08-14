import React, { useState, useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, X, ChevronLeft, CheckCircle, AlertCircle, Plus, Minus } from 'lucide-react';

// Toast code as before...

const Toast = ({ message, type, onClose }) => {
  const bgColor = type === 'success'
    ? 'bg-green-500/20 border-green-500/50'
    : type === 'error'
    ? 'bg-red-500/20 border-red-500/50'
    : 'bg-blue-500/20 border-blue-500/50';
  const textColor = type === 'success'
    ? 'text-green-300'
    : type === 'error'
    ? 'text-red-300'
    : 'text-blue-300';
  const Icon = type === 'success' ? CheckCircle : AlertCircle;
  return (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg border ${bgColor} ${textColor} backdrop-blur-sm animate-slide-in max-w-xs sm:max-w-sm shadow-lg`}>
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-medium">{message}</p>
        <button onClick={onClose} className="ml-auto text-gray-400 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const getItemImageSrc = (item) => {
  if (typeof item.image === 'string') return item.image;
  if (item.image && item.image.url) return item.image.url;
  if (Array.isArray(item.images) && item.images[0]?.url) return item.images[0].url;
  return null;
};

const Cart = () => {
  const {
    cartItems,
    cartCount,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice
  } = useCart();

  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  }, []);
  const hideToast = useCallback(() => setToast(null), []);

  const handleRemoveFromCart = useCallback(
    async (id) => {
      try {
        const item = cartItems.find(item => item._id === id);
        await removeFromCart(id);
        if (item) showToast(`${item.title} removed from cart`, 'success');
      } catch {
        showToast('Failed to remove item from cart', 'error');
      }
    },
    [cartItems, removeFromCart, showToast]
  );

  const handleUpdateQuantity = useCallback(
    async (id, newQuantity) => {
      try {
        if (newQuantity <= 0) {
          await handleRemoveFromCart(id);
          return;
        }
        await updateQuantity(id, newQuantity);
        showToast('Cart updated', 'success');
      } catch {
        showToast('Failed to update quantity', 'error');
      }
    },
    [updateQuantity, handleRemoveFromCart, showToast]
  );

  const handleClearCart = useCallback(async () => {
    try {
      await clearCart();
      showToast('Cart cleared successfully', 'success');
    } catch {
      showToast('Failed to clear cart', 'error');
    }
  }, [clearCart, showToast]);

  const handleCheckout = async () => {
    try {
      navigate('/checkout', {
        state: {
          cartItems,
          totalAmount: getTotalPrice(),
        },
      });
    } catch (error) {
      showToast(error.message || 'Checkout failed', 'error');
    }
  };

  if (cartCount === 0) {
    return (
      <>
        {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col justify-center items-center text-center">
          <div className="relative inline-block mb-6">
            <ShoppingCart className="w-16 h-16 mx-auto text-gray-500" />
            <div className="absolute -top-2 -right-2 w-8 h-8 flex items-center justify-center bg-pink-500 rounded-full">
              <span className="text-white text-sm font-bold">0</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Your cart feels lonely</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Your shopping cart is empty. Let's find some amazing music to fill it up!
          </p>
          <Link to="/music"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-pink-500/20"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Explore Music
          </Link>
        </div>
        <style jsx global>{`
          @keyframes slide-in {
            from { opacity: 0; transform: translateX(100%) translateY(-50%); }
            to { opacity: 1; transform: translateX(0) translateY(0); }
          }
          .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
        `}</style>
      </>
    );
  }

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-white">Your Cart</h1>
              <span className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full text-sm font-medium">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={handleClearCart}
              className="text-gray-400 hover:text-pink-500 transition-colors text-sm sm:text-base flex items-center gap-1"
              aria-label="Clear all items from cart"
            >
              <X className="w-4 h-4" />
              Clear All
            </button>
          </header>
          <section className="bg-gray-800/50 rounded-xl shadow-xl overflow-hidden border border-gray-700/50 backdrop-blur-sm">
            <div className="divide-y divide-gray-700/50">
              {cartItems.map(item => (
                <article key={item._id}
                  className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 hover:bg-gray-800/30 transition-colors"
                >
                  <div className="w-full sm:w-28 h-28 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
                    {getItemImageSrc(item) ? (
                      <img
                        src={getItemImageSrc(item)}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full text-gray-600 text-xs">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <div className="min-w-0">
                        <h2 className="text-lg font-medium text-white line-clamp-1" title={item.title}>{item.title}</h2>
                        <p className="text-gray-400 text-sm line-clamp-1" title={item.artist}>{item.artist}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item._id)}
                        className="text-gray-400 hover:text-pink-500 transition-colors h-6"
                        aria-label={`Remove ${item.title} from cart`}
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center">
                        <button
                          onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-700 rounded-l-md hover:bg-gray-600 transition-colors text-gray-300 hover:text-white"
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 h-8 flex items-center justify-center bg-gray-700 text-white text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-700 rounded-r-md hover:bg-gray-600 transition-colors text-gray-300 hover:text-white"
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-lg font-bold text-white" aria-label={`Total price for ${item.title}`}>
                        ${Number(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <footer className="p-6 border-t border-gray-700/50 bg-gray-800/30 rounded-b-xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-white" aria-label="Total cart price">
                  ${getTotalPrice()}
                </span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-transform transform hover:scale-[1.01] shadow-lg hover:shadow-pink-500/30 flex items-center justify-center gap-2"
                aria-label="Proceed to checkout"
              >
                Proceed to Checkout
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <div className="mt-4 text-center">
                <Link
                  to="/music"
                  className="inline-flex items-center text-gray-400 hover:text-white transition-colors group"
                >
                  <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                  Continue Shopping
                </Link>
              </div>
            </footer>
          </section>
        </div>
      </div>
      <style jsx global>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(100%) translateY(-50%); }
          to { opacity: 1; transform: translateX(0) translateY(0); }
        }
        .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default Cart;
