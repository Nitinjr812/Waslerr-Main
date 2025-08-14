import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Homes";
import Navbar from "./components/Navbar";
import AuthPages from "./pages/Authpage";
// import Loader from "./components/Loader";
// import Music from "./pages/Music"; 
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import ProductsGallery from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Profile from "./pages/Profile";
import GalaxySpinner from "./components/Loader2";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/CheckoutSuccess";
import PayPalCheckout from "./components/PayPalCheckout";
import Orders from "./pages/Orders";
import ThankYouPage from "./pages/Thankyou";

// Protected Route Component for Admin
const ProtectedAdminRoute = ({ children }) => {
  // Check if admin is logged in
  const isAdminAuthenticated = localStorage.getItem('adminAuth') === 'true';

  // If not authenticated, redirect to admin login
  if (!isAdminAuthenticated) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

// Admin Login Route Component
const AdminLoginRoute = () => {
  // Check if admin is already logged in
  const isAdminAuthenticated = localStorage.getItem('adminAuth') === 'true';

  // If already authenticated, redirect to admin dashboard
  if (isAdminAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return <AdminLogin />;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isHardReload = performance.navigation.type === 1 ||
      performance.getEntriesByType("navigation")[0]?.type === "reload";

    if (isHardReload) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="app-container">
      {isLoading ? (
        <GalaxySpinner />
      ) : (
        <CartProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />

              {/* Admin Login Route - redirects to admin if already logged in */}
              <Route path="/admin-login" element={<AdminLoginRoute />} />

              {/* Protected Admin Route - redirects to login if not authenticated */}
              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <Admin />
                  </ProtectedAdminRoute>
                }
              />

              <Route path="/music" element={<ProductsGallery />} />
              <Route path="/auth" element={<AuthPages />} />
              <Route path="/cart" element={<Cart />} /> 
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/checkout/success" element={<SuccessPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/thankyou" element={<ThankYouPage/>} />
              <Route path="/product/:id" element={<ProductDetails />} />

              {/* Redirect any unknown routes */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      )}
    </div>
  );
}

export default App;