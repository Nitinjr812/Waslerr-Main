import React, { useState, useEffect } from 'react';
import { DollarSign, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Not logged in!');
        setLoading(false);
        return;
      }
      try {
        const res = await fetch('https://waslerrfields-backend.onrender.com/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch orders');
        const data = await res.json();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#151a2c] via-[#10152a] to-[#0a0e20] pb-16 relative overflow-x-hidden">
      {/* Subtle starry space effect */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="w-full h-full absolute"
          style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/stardust.png')`, opacity: 0.045 }}
        />
        <div className="absolute w-3/5 h-3/5 top-[-18%] left-[-14%] blur-[82px] opacity-35 bg-gradient-to-br from-blue-300/40 via-cyan-300/35 to-emerald-300/40 rounded-full"></div>
        <div className="absolute w-2/5 h-2/5 bottom-[-13%] right-[-14%] blur-[60px] opacity-30 bg-gradient-to-br from-violet-500/30 to-emerald-400/25 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto p-6 pt-20 flex flex-col gap-7">
        <header className="flex flex-col gap-1 mb-2 md:flex-row md:items-center md:justify-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-300 via-blue-200 to-emerald-200 bg-clip-text text-transparent mb-0 tracking-tight drop-shadow-lg">
              Your Orders
            </h1>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-white/85 space-y-4">
            <svg
              className="w-14 h-14 animate-spin stroke-blue-400"
              fill="none"
              strokeWidth={4}
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <p className="text-xl">Loading your orders...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl p-6 text-center bg-red-900/40 text-red-100 mt-10">{error}</div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center min-h-[40vh] pt-10 text-center space-y-4 text-gray-300">
            <ShoppingBag className="w-16 h-16 text-blue-400 mb-2" />
            <h2 className="text-2xl font-bold">No Orders Found</h2>
            <p>
              You haven't ordered any products yet. Start shopping now, and your orders will appear here!
            </p>
            <button
              onClick={() => navigate('/music')}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-blue-600 hover:to-cyan-500 font-bold rounded-2xl text-white shadow-lg transition-all"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid gap-11 md:grid-cols-2 xl:grid-cols-3">
            {orders
              .slice()
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              .map((order, idx) => (
                <div
                  key={order._id}
                  className="group bg-white/5 backdrop-blur-lg rounded-2xl shadow-xl border border-cyan-300/20 hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 hover:scale-[1.02] duration-300 p-6 cursor-default select-none"
                  style={{ animation: `fadeInUp 0.55s both`, animationDelay: `${idx * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3 flex-wrap text-xs">
                    <span className="bg-cyan-600/30 text-cyan-300 px-3 py-1 rounded-full font-semibold uppercase">
                      {order.status}
                    </span>
                    <span className="bg-blue-600/15 text-blue-200 px-2 py-1 rounded-full font-semibold">
                      {formatDate(order.createdAt)}
                    </span>
                    <span className="ml-auto bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded font-mono">{'#' + order._id.slice(0, 7)}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {order.items.map((item, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => handleProductClick(item.productId)}
                        className="max-w-[125px] flex flex-col items-center bg-black/20 border border-slate-700/30 rounded-lg p-3 transition group-hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        title={item.title}
                      >
                        {item.image ? (
                          <img
                            src={typeof item.image === 'string' ? item.image : item.image?.url || ''}
                            alt={item.title}
                            className="w-14 h-14 rounded mb-2 border border-slate-700 object-cover"
                          />
                        ) : (
                          <div className="w-14 h-14 bg-gray-600 rounded mb-2 flex items-center justify-center text-gray-400 text-xs">
                            No Image
                          </div>
                        )}
                        <div className="text-center">
                          <div className="truncate font-semibold text-gray-100 text-xs">{item.title}</div>
                          <div className="truncate text-blue-300 text-xs">{item.artist}</div>
                          <div className="text-green-300 font-bold text-xs mt-1">${Number(item.price).toFixed(2)}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mt-7">
                    <span className="flex items-center gap-1 text-lg font-extrabold text-white">
                      <DollarSign className="text-yellow-200" />
                      ${Number(order.totalAmount).toFixed(2)}
                    </span>
                    <span className="text-gray-400 text-xs">
                      Placed: {formatDate(order.createdAt)}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(38px) scale(0.94); }
          100% { opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  );
};

export default Orders;
