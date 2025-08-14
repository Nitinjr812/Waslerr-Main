import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Eye, ChevronLeft, ChevronRight, X, CheckCircle, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import GalaxySpinner from '../components/Loader2';

const Toast = ({ message, type, onClose }) => {
  const bgColor =
    type === 'success' ? 'bg-green-500/20 border-green-500/50' :
    type === 'error'   ? 'bg-red-500/20 border-red-500/50' :
                        'bg-blue-500/20 border-blue-500/50';

  const textColor =
    type === 'success' ? 'text-green-300' :
    type === 'error'   ? 'text-red-300' :
                        'text-blue-300';

  const Icon = type === 'success' ? CheckCircle : AlertCircle;

  return (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg border ${bgColor} ${textColor} backdrop-blur-sm animate-galaxy-slide-in max-w-sm`}>
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-medium">{message}</p>
        <button
          onClick={onClose}
          className="ml-auto text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const PaginationButton = React.memo(({ pageNum, currentPage, onClick, isEllipsis }) => {
  if (isEllipsis) {
    return <span className="text-gray-500 select-none">...</span>;
  }
  const active = currentPage === pageNum;
  return (
    <button
      onClick={() => onClick(pageNum)}
      className={`px-3 py-1 sm:px-4 sm:py-2 rounded-lg transition-colors backdrop-blur-sm ${
        active
          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
          : 'bg-gray-800/50 text-gray-300 border border-gray-700 hover:bg-gray-700/50'
      }`}
    >
      {pageNum}
    </button>
  );
});

const ProductsGallery = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [toast, setToast] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const searchTimeoutRef = useRef(null);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'general', label: 'General' },
    { value: 'music', label: 'Music' },
    { value: 'art', label: 'Art' },
    { value: 'photography', label: 'Photography' },
    { value: 'digital', label: 'Digital' }
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const debouncedSearch = useCallback((searchValue) => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = setTimeout(() => {
      setSearchTerm(searchValue);
      setCurrentPage(1);
    }, 500);
  }, []);

  useEffect(() => {
    fetchProducts();
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
    // eslint-disable-next-line
  }, [currentPage, selectedCategory, searchTerm]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 12,
        category: selectedCategory !== 'all' ? selectedCategory : '',
        search: searchTerm,
      });

      const response = await fetch(`https://waslerrfields-backend.onrender.com/api/products?${params}`);
      const data = await response.json();

      if (data.success) {
        setProducts(data.products || []);
        setTotalPages(data.totalPages || 1);
      } else {
        console.error('Failed to fetch products:', data.error);
        showToast('Failed to fetch products', 'error');
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      showToast('Error fetching products', 'error');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    debouncedSearch(e.target.value);
  };

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  }, []);

  const openProductDetails = useCallback((product) => {
    navigate(`/product/${product._id}`);
  }, [navigate]);

  const truncateDescription = useCallback((description, maxLength = 80) => {
    if (!description) return 'No description available';
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength) + '...';
  }, []);

  // Optimized star distribution with fewer stars on mobile
  const stars = useMemo(() => {
    const starCount = isMobile ? 15 : 100; // 15 stars for mobile, 100 for desktop
    return [...Array(starCount)].map((_, i) => {
      const size = Math.random() * 2 + 0.5;
      const opacity = Math.random() * 0.6 + 0.2;
      const delay = Math.random() * 10;
      const duration = Math.random() * 8 + 5;
      return {
        key: `star-${i}`,
        size,
        opacity,
        animationDelay: delay,
        animationDuration: duration,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        boxShadow: `0 0 ${size * 3}px ${size}px rgba(255,255,255,${opacity})`,
      };
    });
  }, [isMobile]);

  // Shooting stars with reduced frequency on mobile
  const [shootingStars, setShootingStars] = useState([]);
  useEffect(() => {
    const generateShootingStar = () => {
      const duration = Math.random() * 2 + 2.5;
      return {
        id: Math.random().toString(36).substr(2, 9),
        left: `${Math.random() * 100 + 10}%`,
        top: `${Math.random() * 100}%`,
        duration,
      };
    };

    const intervalId = setInterval(() => {
      if (isMobile && Math.random() > 0.5) return; // further reduced frequency on mobile

      setShootingStars((stars) => {
        const newStars = [...stars];
        if (newStars.length > (isMobile ? 2 : 8)) { // max 2 shooting stars on mobile
          newStars.splice(0, newStars.length - (isMobile ? 2 : 8));
        }
        newStars.push(generateShootingStar());
        return newStars;
      });
    }, isMobile ? 1500 : 400); // interval 1500ms mobile, 400ms desktop

    return () => clearInterval(intervalId);
  }, [isMobile]);

  if (loading && products.length === 0) {
    return <GalaxySpinner />;
  }

  return (
    <>
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}

      {/* GALAXY BACKGROUND */}
      <div className="min-h-screen relative overflow-hidden pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden z-0">
          {/* Deep Space Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-800"></div>

          {/* Nebula Clouds - Reduced on mobile */}
          {!isMobile && (
            <>
              <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-purple-600/10 blur-[100px] animate-galaxy-pulse-slow"></div>
              <div
                className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-blue-600/10 blur-[100px] animate-galaxy-pulse-slow"
                style={{ animationDelay: '2s' }}
              ></div>
            </>
          )}

          {/* Stars */}
          {stars.map(({ key, size, opacity, animationDelay, animationDuration, left, top, boxShadow }) => (
            <div
              key={key}
              className="absolute rounded-full bg-white animate-galaxy-star-twinkle"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay: `${animationDelay}s`,
                animationDuration: `${animationDuration}s`,
                left,
                top,
                boxShadow,
                backdropFilter: 'blur(0.6px)',
                WebkitBackdropFilter: 'blur(0.6px)',
                border: '0.3px solid rgba(255, 255, 255, 0.15)',
              }}
            />
          ))}

          {/* Shooting Stars (with tail) */}
          {shootingStars.map(({ id, left, top, duration }) => {
            const headSize = Math.random() * 1.5 + 0.8;
            const trailLength = Math.random() * (isMobile ? 60 : 120) + (isMobile ? 40 : 80);
            return (
              <div
                key={id}
                className="absolute animate-galaxy-shooting-star"
                style={{
                  left,
                  top,
                  animationDuration: `${duration}s`,
                  opacity: 0,
                }}
              >
                {/* Head */}
                <div
                  className="absolute rounded-full bg-white"
                  style={{
                    width: `${headSize}px`,
                    height: `${headSize}px`,
                    boxShadow: `0 0 12px 4px rgba(255,255,255,0.9)`,
                    zIndex: 2,
                  }}
                />

                {/* Tail */}
                <div
                  className="absolute h-[2px] bg-gradient-to-r from-white to-transparent"
                  style={{
                    width: `${trailLength}px`,
                    transform: 'rotate(-45deg)',
                    transformOrigin: 'left center',
                    top: `${headSize / 2}px`,
                    left: `${headSize}px`,
                    opacity: 0.85,
                    filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.6))',
                    zIndex: 1,
                    borderRadius: '9999px',
                  }}
                />
              </div>
            );
          })}

          {/* Galactic Core Glow - Reduced on mobile */}
          {!isMobile && (
            <div
              className="absolute bottom-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full bg-purple-500/10 blur-[100px] animate-galaxy-pulse-slow"
              style={{ animationDelay: '1s' }}
            ></div>
          )}
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-3 sm:mb-4">
              Premium Product Collection
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-2">
              Discover handcrafted products from world-class creators
            </p>
          </motion.div>

          {/* Search and Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-3 sm:gap-4 items-center justify-between mb-6 sm:mb-8 bg-gray-800/50 p-4 sm:p-6 rounded-xl shadow-lg backdrop-blur-sm"
          >
            <div className="relative w-full md:flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 sm:py-3 bg-gray-700/80 text-white border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-gray-400 backdrop-blur-sm"
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
              <Filter className="w-5 h-5 text-gray-400 hidden sm:block" />
              <select
                value={selectedCategory}
                onChange={e => handleCategoryChange(e.target.value)}
                className="w-full md:w-auto px-3 sm:px-4 py-2 sm:py-3 bg-gray-700/80 text-white border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Loading indicator */}
          {loading && products.length > 0 && (
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 text-gray-400">
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-pink-500"></div>
                Searching...
              </div>
            </div>
          )}

          {/* Products grid */}
          {products.length === 0 && !loading ? (
            <div className="text-center text-gray-400 text-lg sm:text-xl">
              {searchTerm ? `No products found for "${searchTerm}"` : 'No products available yet.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: isMobile ? 1 : 1.03 }}
                  className="bg-gray-800/50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer backdrop-blur-sm"
                  onClick={() => openProductDetails(product)}
                >
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    {product.images && product.images.length > 0 && product.images[0].url ? (
                      <img
                        loading="lazy"
                        src={product.images[0].url}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-800 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-10 sm:h-12 w-10 sm:w-12 text-white opacity-50"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3 sm:p-4">
                      <span className="bg-pink-600 text-white px-2 py-1 rounded-md text-xs font-bold">
                        {product.category || 'Product'}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
                      <div className="bg-white/90 text-pink-600 rounded-full p-2 sm:p-3 shadow-lg transform group-hover:scale-110 transition-transform">
                        <Eye className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                    </div>
                    {product.images && product.images.length > 1 && (
                      <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                        +{product.images.length - 1} more
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1 pr-2 sm:pr-3">
                        <h3 className="text-base sm:text-lg font-bold text-white truncate">{product.title}</h3>
                        <p className="text-xs sm:text-sm text-gray-400 mb-1">{product.artist}</p>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                          {truncateDescription(product.description, isMobile ? 60 : 80)}
                        </p>
                      </div>
                      {product.versions && product.versions.length > 0 && (
                        <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-bold whitespace-nowrap">
                          ${product.versions[0].price}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 sm:mt-4 flex justify-between items-center">
                      <span className="text-xs text-gray-400">
                        {product.versions ? `${product.versions.length} versions` : 'Digital'}
                      </span>
                      <button className="text-pink-500 hover:text-pink-400 text-xs sm:text-sm font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex justify-center items-center mt-8 sm:mt-12 space-x-1 sm:space-x-2 select-none"
            >
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 sm:p-3 rounded-lg bg-gray-800/50 text-gray-300 border border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700/50 transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[...Array(totalPages)].map((_, index) => {
                const pageNum = index + 1;
                if (totalPages > 7) {
                  if (
                    pageNum === 1 ||
                    pageNum === totalPages ||
                    (pageNum >= currentPage - 2 && pageNum <= currentPage + 2)
                  ) {
                    return (
                      <PaginationButton
                        key={pageNum}
                        pageNum={pageNum}
                        currentPage={currentPage}
                        onClick={setCurrentPage}
                        isEllipsis={false}
                      />
                    );
                  } else if (pageNum === currentPage - 3 || pageNum === currentPage + 3) {
                    return (
                      <PaginationButton
                        key={`ellipsis-${pageNum}`}
                        pageNum={pageNum}
                        currentPage={currentPage}
                        onClick={setCurrentPage}
                        isEllipsis={true}
                      />
                    );
                  }
                  return null;
                } else {
                  return (
                    <PaginationButton
                      key={pageNum}
                      pageNum={pageNum}
                      currentPage={currentPage}
                      onClick={setCurrentPage}
                      isEllipsis={false}
                    />
                  );
                }
              })}
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 sm:p-3 rounded-lg bg-gray-800/50 text-gray-300 border border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700/50 transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* CSS animations */}
      <style jsx global>{`
        @keyframes galaxy-slide-in {
          from {
            opacity: 0;
            transform: translateX(100%) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(0);
          }
        }
        @keyframes galaxy-star-twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.9);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        @keyframes galaxy-shooting-star {
          0% {
            transform: translateX(0) translateY(0);
            opacity: 0;
            box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0);
          }
          10% {
            opacity: 1;
            box-shadow: 0 0 14px 5px white;
          }
          100% {
            transform: translateX(-50vw) translateY(50vh);
            opacity: 0;
            box-shadow: 0 0 20px 7px rgba(255, 255, 255, 0);
          }
        }
        @keyframes galaxy-pulse-slow {
          0%, 100% {
            opacity: 0.05;
            transform: scale(1);
          }
          50% {
            opacity: 0.15;
            transform: scale(1.05);
          }
        }

        .animate-galaxy-slide-in {
          animation: galaxy-slide-in 0.3s ease-out forwards;
        }
        .animate-galaxy-star-twinkle {
          animation: galaxy-star-twinkle ease-in-out infinite;
        }
        .animate-galaxy-shooting-star {
          animation-name: galaxy-shooting-star;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        .animate-galaxy-pulse-slow {
          animation: galaxy-pulse-slow 12s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default ProductsGallery;
