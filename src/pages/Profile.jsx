import React, { useState, useEffect } from 'react';
import { User, Mail, Package, Settings, Crown, ShoppingBag, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Loading/empty/view helpers
const Profile = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ordersError, setOrdersError] = useState(null);

  const navigate = useNavigate();

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return setError('No authentication token found'), setLoading(false);
        const response = await fetch('https://waslerrfields-backend.onrender.com/api/auth/me', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        if (!response.ok) throw new Error('Failed to fetch user data');
        const userData = await response.json();
        const joinedDate = new Date(userData.createdAt);
        const currentDate = new Date();
        const joinedDays = Math.floor((currentDate - joinedDate) / (1000 * 60 * 60 * 24));
        setUser({
          ...userData,
          joinedDays
        });
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  // Fetch user orders
  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      if (!token) return setOrdersError('No authentication token found'), setOrdersLoading(false);
      try {
        const res = await fetch('https://waslerrfields-backend.onrender.com/api/orders', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        if (!res.ok) throw new Error('Failed to fetch orders');
        const data = await res.json();
        setOrders(data.orders || []);
      } catch (err) {
        setOrdersError(err.message);
      } finally {
        setOrdersLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Update total orders in user block when orders loaded
  useEffect(() => {
    if (user) setUser(u => ({ ...u, totalOrders: orders.length }));
  }, [orders]);

  const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase() || '';
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-emerald-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-emerald-400"></div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-emerald-900 flex items-center justify-center">
        <div className="text-red-400 text-center">
          <p className="text-xl mb-2">Error loading profile</p>
          <p className="text-sm opacity-75">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-emerald-900 p-4 pt-16">
      {/* Background Pattern Enhancement */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-15">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #10b981 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)`
        }}/>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-violet-400 bg-clip-text text-transparent mb-2">
            Profile
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-violet-400 mx-auto rounded-full"></div>
        </div>
        {/* Main Profile Card */}
        <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-8 mb-8 shadow-2xl">
          {/* Avatar & Info */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
            <div className="relative group">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-violet-500 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl overflow-hidden relative">
                {getInitials(user.name)}
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/25 via-transparent to-violet-500/25 rounded-full blur-xl pointer-events-none" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">{user.name}</h2>
                {user.role === 'admin' && (
                  <Crown className="w-6 h-6 text-yellow-400" />
                )}
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-slate-300 mb-4">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span className="text-lg">{user.email}</span>
              </div>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                  <span className="text-emerald-400 font-semibold capitalize">{user.role}</span>
                </div>
                <div className="bg-violet-500/10 border border-violet-500/20 px-4 py-2 rounded-xl">
                  <span className="text-violet-400 font-semibold">{user.joinedDays} days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
            <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border border-emerald-500/20 rounded-2xl p-6 text-center hover:from-emerald-500/15 hover:to-emerald-600/15 transition-all duration-300">
              <Package className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-1">{user.totalOrders || 0}</h3>
              <p className="text-emerald-400 font-medium">Total Orders</p>
            </div>
            <div className="bg-gradient-to-br from-violet-500/10 to-violet-600/10 border border-violet-500/20 rounded-2xl p-6 text-center hover:from-violet-500/15 hover:to-violet-600/15 transition-all duration-300">
              <User className="w-8 h-8 text-violet-400 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-1">Member</h3>
              <p className="text-violet-400 font-medium">Since {formatDate(user.createdAt)}</p>
            </div>
            <div className="bg-gradient-to-br from-slate-500/10 to-slate-600/10 border border-slate-500/20 rounded-2xl p-6 text-center hover:from-slate-500/15 hover:to-slate-600/15 transition-all duration-300">
              <Settings className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-1">Active</h3>
              <p className="text-slate-400 font-medium">Account Status</p>
            </div>
          </div>
        </div>

        {/* ----- Orders Section (HISTORY) ----- */}
        <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Package className="w-6 h-6 text-emerald-400" />
            <h3 className="text-2xl font-bold text-white">Order History</h3>
          </div>
          {ordersLoading ? (
            <div className="py-12 flex flex-col items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-emerald-400"></div>
              <div className="mt-4 text-slate-300">Loading your orders...</div>
            </div>
          ) : ordersError ? (
            <div className="p-4 rounded-xl bg-red-900/40 text-red-300 text-center">
              Failed to load orders: {ordersError}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-slate-600/20 to-slate-700/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-12 h-12 text-slate-500" />
              </div>
              <h4 className="text-xl font-semibold text-slate-300 mb-2">No Orders Yet</h4>
              <p className="text-slate-400 mb-6">
                As soon as you make a purchase, your orders will show up here.
              </p>
              <button
                onClick={() => navigate("/music")}
                className="bg-gradient-to-r from-emerald-500 to-violet-500 hover:from-emerald-600 hover:to-violet-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map(order => (
                <div key={order._id} className="p-6 rounded-2xl border border-emerald-200/10 bg-slate-900/50 hover:shadow-xl transition group">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <div className="flex-1 flex flex-wrap gap-2">
                      <span className="bg-emerald-500/15 text-emerald-300 px-3 py-1 rounded-full text-xs font-medium">
                        {order.status.toUpperCase()}
                      </span>
                      <span className="bg-violet-500/15 text-violet-300 px-3 py-1 rounded-full text-xs font-medium">
                        {formatDate(order.createdAt)}
                      </span>
                      <span className="bg-yellow-500/10 text-yellow-300 px-2 py-1 rounded-full text-xs font-medium">
                        ID: {order._id.slice(0, 7)}...
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-lg text-white font-bold bg-gradient-to-r from-emerald-600/20 to-violet-500/20 px-4 py-1 rounded-full">
                      <DollarSign className="w-4 h-4 text-yellow-500" />
                      {Number(order.totalAmount).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-5 mt-3">
                    {order.items.map((item, i) => (
                      <div key={i}
                        className="flex flex-col items-center rounded-xl p-3 bg-black/30 border border-slate-500/15 w-32 shadow group-hover:scale-105 transition"
                      >
                        {item.image ? (
                          <img
                            src={typeof item.image === 'string' ? item.image : item.image?.url || ''}
                            alt={item.title}
                            className="w-16 h-16 object-cover rounded mb-2 border border-slate-800"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-slate-600/50 rounded mb-2 flex items-center justify-center text-slate-400 text-xs">
                            No Image
                          </div>
                        )}
                        <div className="text-center">
                          <div className="font-bold text-slate-200 text-sm line-clamp-1" title={item.title}>{item.title}</div>
                          <div className="text-slate-400 text-xs line-clamp-1 mb-1">{item.artist}</div>
                          <div className="text-emerald-400 text-xs font-medium">${Number(item.price).toFixed(2)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center relative z-10">
          <button className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-400 px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105">
            Edit Profile
          </button>
          <button className="bg-slate-500/20 hover:bg-slate-500/30 border border-slate-500/40 text-slate-400 px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105">
            Help & Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
