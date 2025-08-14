import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";

// Truncated description with "Read More"
function TruncatedDescription({ description, maxLength, onReadMore }) {
  if (!description) return <span className="text-gray-400">–</span>;
  if (description.length <= maxLength)
    return <span className="text-gray-400">{description}</span>;

  return (
    <span className="text-gray-400">
      {description.slice(0, maxLength).trim()}...
      <button
        className="ml-1 text-violet-400 underline font-medium hover:text-emerald-400 transition-colors"
        onClick={onReadMore}
      >
        Read More
      </button>
    </span>
  );
}

const AlbumCard = ({
  album,
  index,
  onCardClick,
  onReadMore,
  onCartClick,
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "-50px 0px",
  });

  return (
    <div
      ref={ref}
      key={album.id}
      className={`
        group bg-gradient-to-br from-gray-900 via-black to-gray-800 hover:shadow-xl
        rounded-xl sm:rounded-2xl overflow-hidden border border-gray-700/40 hover:border-emerald-400/30
        transition-all duration-700 transform hover:scale-[1.03] hover:-translate-y-2
        cursor-pointer relative
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
      `}
      style={{ transitionDelay: `${index * 120}ms` }}
      onClick={() => onCardClick(album)}
    >
      <div className="relative overflow-hidden">
        <img
          src={album.image}
          alt={album.title}
          className="w-full h-36 sm:h-44 md:h-56 object-cover group-hover:scale-[1.08] transition-all duration-700 rounded-t-xl"
        />
        {/* Badge, top left */}
        <div className="absolute top-2 left-2">
          <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-violet-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm
            group-hover:animate-glow">
            {album.badge}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-emerald-500/5 group-hover:to-emerald-500/10 transition-all duration-700 pointer-events-none"></div>
      </div>
      <div className="px-3 pb-3 sm:px-4 sm:pb-4 lg:px-5 lg:pb-5 pt-3 bg-black/10">
        <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-1 group-hover:text-emerald-400 transition-all duration-500 line-clamp-1">
          {album.title}
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm mb-1 truncate">{album.artist}</p>
        <p className="text-xs text-violet-400 mb-2 truncate capitalize">{album.genre}</p>
        <div
          className="min-h-[2.7em] text-xs sm:text-sm mb-2 leading-snug"
          onClick={e => {
            e.stopPropagation();
            onReadMore(album);
          }}
        >
          <TruncatedDescription
            description={album.description}
            maxLength={90}
            onReadMore={e => {
              e.preventDefault(); e.stopPropagation();
              onReadMore(album);
            }}
          />
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg sm:text-xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-all duration-300">
            {album.price}
          </span>
          {album.originalPrice ? (
            <span className="text-xs sm:text-sm text-gray-500 line-through group-hover:text-gray-400 transition-all duration-300">
              {album.originalPrice}
            </span>
          ) : null}
        </div>
        <button
          className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-violet-600 hover:from-emerald-500 hover:via-teal-500 hover:to-violet-500 text-white py-2 rounded-lg font-semibold text-sm transition-all duration-400 shadow shadow-emerald-500/10 group-hover:animate-pulse-glow mt-1"
          onClick={e => {
            e.stopPropagation();
            onCartClick(album);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const FeaturedAlbumsSection = () => {
  const navigate = useNavigate();
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlbums = async () => {
      setLoading(true);
      try {
        const resp = await fetch("https://waslerrfields-backend.onrender.com/api/products");
        const result = await resp.json();
        if (result.success && Array.isArray(result.products)) {
          const sorted = result.products
            .filter(p => !!p.versions?.[0] && !!p.images?.[0])
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 4);

          const mapped = sorted.map((prod) => ({
            id: prod._id,
            title: prod.title,
            artist: prod.artist || "Unknown Artist",
            price: prod.versions?.[0]?.price
              ? `₹${prod.versions[0].price}`
              : "--",
            originalPrice:
              prod.versions?.[0]?.originalPrice &&
              prod.versions[0].originalPrice !== prod.versions[0].price
                ? `₹${prod.versions[0].originalPrice}`
                : null,
            image:
              prod.images?.[0]?.url ||
              "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop",
            badge: "New Release",
            genre: prod.category || "Music",
            description: prod.description || "",
          }));
          setAlbums(mapped);
        } else setAlbums([]);
      } catch {
        setAlbums([]);
      }
      setLoading(false);
    };
    fetchAlbums();
  }, []);

  // Navigation handler
  const handleCardClick = album => {
    navigate(`/product/${album.id}`);
  };

  const handleReadMore = album => {
    navigate(`/product/${album.id}`);
  };

  // Just use alert for Add to Cart (customize for real app)
  const handleCartClick = album => {
    alert(`"${album.title}" added to cart!`);
  };

  return (
    <section className="py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-violet-400 bg-clip-text text-transparent animate-gradient-shift">
            New Released Songs
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">Latest from your artists</p>
        </div>
        <div className="min-h-[16rem]">
          {loading ? (
            <div className="loader-container">
              <div className="loader-spinner"></div>
            </div>
          ) : albums.length === 0 ? (
            <div className="text-center text-gray-500">No new releases yet.</div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {albums.map((album, idx) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  index={idx}
                  onCardClick={handleCardClick}
                  onReadMore={handleReadMore}
                  onCartClick={handleCartClick}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Loader, animation, and effect styles */}
      <style jsx="true" global="true">{`
        .loader-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 10rem;
        }
        .loader-spinner {
          width: 60px; height: 60px; border-radius: 50%;
          border: 6px solid transparent;
          border-top-color: #10b981;
          border-right-color: #a78bfa;
          border-bottom-color: #3b82f6;
          animation: spin 1.2s linear infinite;
          box-shadow: 0 0 15px #10b981, 0 0 25px #a78bfa, 0 0 35px #3b82f6;
        }
        @keyframes spin { from { transform: rotate(0deg);} to {transform: rotate(360deg);} }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); transform: scale(1);}
          50% { box-shadow: 0 0 30px rgba(16, 185, 129, 0.6),0 0 40px rgba(139, 92, 246, 0.3); transform: scale(1.05);}
        }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        @keyframes shimmer { 0% {transform: translateX(0);} 100% {transform: translateX(4px);}}
        .animate-shimmer { animation: shimmer 0.3s ease-in-out;}
        @keyframes gradient-shift { 0%,100%{background-position:0% 50%;} 50%{background-position:100% 50%;}}
        .animate-gradient-shift { background-size: 200% 200%; animation: gradient-shift 4s ease infinite;}
        @keyframes pulse-glow { 0%,100%{box-shadow:0 0 20px rgba(16,185,129,0.3);} 50%{box-shadow:0 0 30px rgba(16,185,129,0.6),0 0 40px rgba(139,92,246,0.4);}}
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite;}
      `}</style>
    </section>
  );
};

export default FeaturedAlbumsSection;
