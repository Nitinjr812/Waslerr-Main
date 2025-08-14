import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { X, ChevronLeft, AlertCircle } from 'lucide-react';

const CheckoutPage = () => {
    const { state = { cartItems: [], totalAmount: 0 } } = useLocation();
    const { clearCart } = useCart();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Safely extract cartItems and totalAmount
    const cartItems = Array.isArray(state?.cartItems) ? state.cartItems : [];
    const totalAmount = Number(state?.totalAmount) || 0;

    // Redirect away if cart is empty
    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [cartItems, navigate]);

    // Handler for PayPal checkout
    const handlePayPalCheckout = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch('https://waslerrfields-backend.onrender.com/api/payment/create-paypal-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({
                    items: cartItems,
                    totalAmount: totalAmount.toFixed(2)
                }),
                credentials: 'include',
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Payment failed');
            }

            if (!data.approvalUrl) {
                throw new Error('Missing PayPal approval URL');
            }

            // Redirect to PayPal payment page
            window.location.href = data.approvalUrl;
        } catch (err) {
            console.error('Payment error:', err);
            setError(err.message);
            setLoading(false);
        }
    };

    // Handler for free order (total = $0)
    const handleFreeOrder = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch('https://waslerrfields-backend.onrender.com/api/payment/free-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ items: cartItems }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to place free order');
            }

            await clearCart();

            // Open first download link if available
            if (data.downloadLinks && data.downloadLinks.length) {
                window.open(data.downloadLinks[0].url, '_blank');
            }

            // Automatically navigate to the Thank You page
            navigate('/thankyou');
        } catch (err) {
            console.error('Free order error:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center justify-center text-center">
                <p className="text-white text-lg mb-4">Your cart is empty. Please add items to proceed.</p>
                <Link to="/music" className="text-blue-400 hover:underline">
                    Browse Music
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <Link
                        to="/cart"
                        className="inline-flex items-center text-gray-400 hover:text-white transition-colors group"
                    >
                        <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
                        Back to Cart
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="bg-gray-800/50 rounded-xl shadow-xl overflow-hidden border border-gray-700/50 backdrop-blur-sm p-6">
                        <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                        <div className="divide-y divide-gray-700/50 mb-6 max-h-[400px] overflow-y-auto">
                            {cartItems.map(item => (
                                <div key={item._id} className="py-4 flex items-center">
                                    <div className="w-16 h-16 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0 mr-4">
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-white font-medium">{item.title}</h3>
                                        <p className="text-gray-400 text-sm">{item.artist}</p>
                                    </div>
                                    <div className="text-right min-w-[80px]">
                                        <p className="text-white">${(Number(item.price) * Number(item.quantity)).toFixed(2)}</p>
                                        <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-700/50 pt-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-400">Subtotal</span>
                                <span className="text-white">${totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-400">Shipping</span>
                                <span className="text-white">Free</span>
                            </div>
                            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700/50">
                                <span className="text-lg font-bold text-white">Total</span>
                                <span className="text-xl font-bold text-white">${totalAmount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Section */}
                    <div className="bg-gray-800/50 rounded-xl shadow-xl overflow-hidden border border-gray-700/50 backdrop-blur-sm p-6">
                        <h2 className="text-2xl font-bold text-white mb-6">Payment Method</h2>

                        <div className="mb-8">
                            {totalAmount === 0 ? (
                                <button
                                    onClick={handleFreeOrder}
                                    disabled={loading}
                                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Processing Free Order...' : 'Place Free Order & Download Instantly'}
                                </button>
                            ) : (
                                <button
                                    onClick={handlePayPalCheckout}
                                    disabled={loading}
                                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        'Processing...'
                                    ) : (
                                        <>
                                            <img
                                                src="https://www.paypalobjects.com/webstatic/en_US/i/buttons/PP_logo_h_100x26.png"
                                                alt="PayPal"
                                                className="h-6 mr-2"
                                            />
                                            Checkout
                                        </>
                                    )}
                                </button>
                            )}
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-300 rounded-lg flex items-start mb-4">
                                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium">Payment Error</p>
                                    <p className="text-sm mt-1">{error}</p>
                                    <button
                                        onClick={() => setError(null)}
                                        className="text-xs mt-2 text-red-200 hover:text-white flex items-center"
                                    >
                                        <X className="w-3 h-3 mr-1" /> Dismiss
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="mt-6 text-sm text-gray-400">
                            <p>
                                Your personal data will be used to process your order, support your experience
                                throughout this website, and for other purposes described in our privacy policy.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
