import { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();
const API_BASE_URL = 'https://waslerrfields-backend.onrender.com';

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
    if (token) loadCartFromServer();
    else {
      setCartItems([]);
      setCartCount(0);
      setIsLoaded(true);
    }
  }, []);

  const loadCartFromServer = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No authentication token');
      const response = await fetch(`${API_BASE_URL}/api/cart`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.ok) {
        const cart = await response.json();
        setCartItems(cart.items || []);
        updateCartCount(cart.items || []);
      } else {
        setIsAuthenticated(false);
        setCartItems([]);
        setCartCount(0);
        toast.error('Session expired. Please login again.');
      }
    } catch {
      toast.error('Failed to load your cart');
    } finally {
      setIsLoaded(true);
    }
  };

  const saveCartToServer = async (items) => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('User not authenticated');
    const transformedItems = items.map(item => ({
      productId: item._id || item.productId,
      title: item.title,
      artist: item.artist,
      price: Number(item.price),
      // GUARANTEED IMAGE URL STRING (handle image object and fallback)
      image:
        typeof item.image === 'string'
          ? item.image
          : (item.image && item.image.url)
            ? item.image.url
            : (Array.isArray(item.images) && item.images[0]?.url)
              ? item.images[0].url
              : '',
      quantity: Number(item.quantity) || 1
    }));
    const response = await fetch(`${API_BASE_URL}/api/cart`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ items: transformedItems })
    });
    if (!response.ok) throw new Error('Failed to save cart');
    return await response.json();
  };

  const updateCartCount = (items) => {
    setCartCount(items.reduce((total, item) => total + item.quantity, 0));
  };

  // Add to cart - always attempt to get image from images[0].url if available
  const addToCart = async (item) => {
    if (!isAuthenticated) {
      toast.error('Please login first to add items to cart');
      return;
    }
    try {
      const newItems = [...cartItems];
      const existingItem = newItems.find(i => i._id === item._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        // Always try to get image from item.images[0].url if image missing
        const newItem = {
          ...item,
          image:
            item.image ||
            (Array.isArray(item.images) && item.images[0]?.url) ||
            '',
          quantity: 1
        };
        newItems.push(newItem);
      }
      await saveCartToServer(newItems);
      setCartItems(newItems);
      updateCartCount(newItems);
    } catch (error) {
      toast.error(error.message || 'Failed to add item to cart');
    }
  };

  const removeFromCart = async (id) => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      return;
    }
    try {
      const newItems = cartItems.filter(item => item._id !== id);
      await saveCartToServer(newItems);
      setCartItems(newItems);
      updateCartCount(newItems);
    } catch (error) {
      toast.error(error.message || 'Failed to remove item from cart');
    }
  };

  const updateQuantity = async (id, quantity) => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      return;
    }
    const numQuantity = Number(quantity);
    if (numQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    try {
      const newItems = cartItems.map(item =>
        item._id === id ? { ...item, quantity: numQuantity } : item
      );
      await saveCartToServer(newItems);
      setCartItems(newItems);
      updateCartCount(newItems);
    } catch (error) {
      toast.error(error.message || 'Failed to update quantity');
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/cart`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.ok) {
        setCartItems([]);
        setCartCount(0);
        toast.success('Cart cleared successfully');
      } else {
        throw new Error('Failed to clear cart');
      }
    } catch (error) {
      toast.error(error.message || 'Failed to clear cart');
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + (Number(item.price) * Number(item.quantity)), 0
    ).toFixed(2);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
        isLoaded,
        isAuthenticated,
        loadCartFromServer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
