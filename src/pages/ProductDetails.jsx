import { useParams } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Toast Component
const Toast = ({ message, type, onClose }) => {
  const bgColor = type === 'success' ? 'bg-green-500/20 border-green-500/50' :
    type === 'error' ? 'bg-red-500/20 border-red-500/50' :
      'bg-blue-500/20 border-blue-500/50';

  const textColor = type === 'success' ? 'text-green-300' :
    type === 'error' ? 'text-red-300' :
      'text-blue-300';

  const Icon = type === 'success' ? CheckCircle : AlertCircle;

  return (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg border ${bgColor} ${textColor} backdrop-blur-sm animate-slide-in max-w-sm`}>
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

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [toast, setToast] = useState(null);
  const { addToCart, isAuthenticated } = useCart();

  // Toast helper functions
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://waslerrfields-backend.onrender.com/api/products/${id}`);
        const data = await response.json();

        if (data.success && data.product) {
          setProduct(data.product);
          // Set default version to first one if available
          if (data.product.versions && data.product.versions.length > 0) {
            setSelectedVersion(data.product.versions[0]);
          }
          setError(null);
        } else {
          setError('Product not found');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Enhanced add to cart handler with toast notifications
  const handleAddToCart = useCallback(async () => {
    if (!isAuthenticated) {
      showToast('Please login to add items to cart', 'error');
      return;
    }
    if (!selectedVersion) {
      showToast('Please select a version to add to cart', 'error');
      return;
    }

    setIsAddingToCart(true);
    try {
      // GET image from product.images array!
      const cartItem = {
        _id: product._id,
        productId: product._id,
        title: product.title || 'Untitled',
        artist: product.artist || 'Unknown Artist',
        price: selectedVersion.price,
        version: selectedVersion.name,
        image: product.images?.[0]?.url || '', // 3rd time: this is must!
        quantity: 1
      };
      await addToCart(cartItem);
      showToast(`${product.title} (${selectedVersion.name}) added to cart successfully!`, 'success');
    } catch (error) {
      showToast('Failed to add item to cart. Please try again.', 'error');
    } finally {
      setIsAddingToCart(false);
    }
  }, [product, selectedVersion, addToCart, isAuthenticated, showToast]);


  const nextImage = () => {
    if (product.images && product.images.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    }
  };

  const prevImage = () => {
    if (product.images && product.images.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center pt-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="text-4xl text-white font-bold mb-4">Product not found</h1>
          <p className="text-gray-400">{error || 'The requested product does not exist.'}</p>
          <p className="text-gray-500 mt-2">ID: {id}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2">
              {/* Image Gallery */}
              <div className="w-full aspect-square rounded-xl shadow-2xl overflow-hidden mb-6 relative">
                {product.images && product.images.length > 0 ? (
                  <>
                    <img
                      src={product.images[currentImageIndex]?.url}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                    {product.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                          {product.images.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentImageIndex(index)}
                              className={`w-2 h-2 rounded-full transition-colors ${currentImageIndex === index ? 'bg-white' : 'bg-white/50'
                                }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-800 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-white opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Version Selection & Purchase Section */}
              <div className="bg-gray-800 p-6 rounded-xl">
                {/* Version Selection */}
                {product.versions && product.versions.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-3">Choose Version</h3>
                    <div className="space-y-2">
                      {product.versions.map((version, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedVersion(version)}
                          className={`w-full p-3 rounded-lg border-2 transition-colors text-left ${selectedVersion === version
                            ? 'border-pink-500 bg-pink-500/10'
                            : 'border-gray-600 hover:border-gray-500'
                            }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-white font-medium">{version.name}</p>
                              <p className="text-gray-400 text-sm">{version.description}</p>
                            </div>
                            <span className="text-pink-400 font-bold">${version.price}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price and Add to Cart */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-white">
                    ${selectedVersion ? selectedVersion.price : (product.versions?.[0]?.price || '0.00')}
                  </span>
                  <button
                    onClick={handleAddToCart}
                    disabled={isAddingToCart || !selectedVersion}
                    className={`bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors ${isAddingToCart || !selectedVersion ? 'opacity-50 cursor-not-allowed' : ''
                      } ${!isAuthenticated ? 'opacity-75' : ''}`}
                  >
                    {isAddingToCart ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                        Adding...
                      </div>
                    ) : (
                      'Add to Cart'
                    )}
                  </button>
                </div>

                {/* Authentication Status Indicator */}
                {!isAuthenticated && (
                  <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-600 rounded-lg">
                    <p className="text-yellow-400 text-sm text-center">
                      Please login to add items to cart
                    </p>
                  </div>
                )}

                {/* Version Selection Reminder */}
                {product.versions && product.versions.length > 0 && !selectedVersion && (
                  <div className="p-3 bg-blue-900/20 border border-blue-600 rounded-lg">
                    <p className="text-blue-400 text-sm text-center">
                      Please select a version above
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="md:w-1/2">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{product.title}</h1>
              <p className="text-xl text-gray-300 mb-4">{product.artist}</p>
              <div className="flex items-center gap-2 mb-6">
                <span className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {product.category || 'Digital Product'}
                </span>
                {product.versions && (
                  <span className="text-gray-300">
                    {product.versions.length} version{product.versions.length !== 1 ? 's' : ''} available
                  </span>
                )}
              </div>

              <div className="prose prose-invert max-w-none">
                <h2 className="text-xl font-semibold text-white mb-3">About This Product</h2>
                <p className="text-gray-300 mb-6 leading-relaxed text-base">
                  {product.description || 'No description available for this product.'}
                </p>

                <h2 className="text-xl font-semibold text-white mb-3">Features</h2>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li className="flex gap-2 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>High Quality Digital Product</span>
                  </li>
                  <li className="flex gap-2 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Instant Download</span>
                  </li>
                  <li className="flex gap-2 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Commercial License Included</span>
                  </li>
                  <li className="flex gap-2 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Created by: {product.artist}</span>
                  </li>
                </ul>

                {/* Product details */}
                <div className="mt-8 bg-gray-800 p-4 rounded-lg">
                  <h2 className="text-xl font-semibold text-white mb-3">Product Details</h2>
                  <div className="flex items-center gap-4">
                    <div className="bg-pink-500/20 p-3 rounded-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">{product.title}</p>
                      <p className="text-gray-400 text-sm">Category: {product.category}</p>
                      <p className="text-gray-400 text-sm">
                        Added: {product.createdAt ? formatDate(product.createdAt) : 'Unknown'}
                      </p>
                      {product.images && (
                        <p className="text-gray-400 text-sm">
                          {product.images.length} image{product.images.length !== 1 ? 's' : ''} included
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Selected Version Details */}
                {selectedVersion && (
                  <div className="mt-6 bg-gray-800 p-4 rounded-lg">
                    <h2 className="text-xl font-semibold text-white mb-3">Selected Version</h2>
                    <div className="space-y-2">
                      <p className="text-white font-medium">{selectedVersion.name}</p>
                      <p className="text-gray-400 text-sm">{selectedVersion.description}</p>
                      <p className="text-pink-400 font-bold text-lg">${selectedVersion.price}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CSS Styles */}
        <style jsx global>{`
            @keyframes slide-in {
              from { 
                opacity: 0; 
                transform: translateX(100%) translateY(-50%);
              }
              to { 
                opacity: 1; 
                transform: translateX(0) translateY(0);
              }
            }
            
            .animate-slide-in {
              animation: slide-in 0.3s ease-out forwards;
            }
          `}</style>
      </motion.div>
    </>
  );
};

export default ProductDetails;