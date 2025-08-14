import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import musicData from '../assets/music-data.json';
import Loader from '../components/Loader';  

const Music = () => {
  const [musicTracks, setMusicTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMusic = () => {
      setTimeout(() => {
        setMusicTracks(musicData);
        setLoading(false);
      }, 500);
    };

    loadMusic();
  }, []);

  const truncateDescription = (description, maxLength = 80) => {
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength) + '...';
  };

  if (loading) {
    return <Loader />; // Using your custom loader here
  }

   
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-4">
            Premium Music Collection
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover handcrafted tracks from world-class producers
          </p>
        </motion.div>

        {musicTracks.length === 0 ? (
          <div className="text-center text-gray-400 text-xl">
            No music tracks available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {musicTracks.map((track, index) => (
              <motion.div
                key={track._id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <Link to={`/music/${track._id}`} className="block">
                  <div className="relative h-48 overflow-hidden">
                    {track.image ? (
                      <img
                        src={track.image}
                        alt={track.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-800 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                      <span className="bg-pink-600 text-white px-2 py-1 rounded-md text-xs font-bold">
                        {track.genre || 'Music'}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
                      <div className="bg-white/90 text-pink-600 rounded-full p-3 shadow-lg transform group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1 pr-3">
                        <h3 className="text-lg font-bold text-white truncate">{track.title}</h3>
                        <p className="text-sm text-gray-400 mb-1">{track.artist}</p>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {truncateDescription(track.description)}
                        </p>
                      </div>
                      <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-md text-sm font-bold whitespace-nowrap">
                        ${track.price}
                      </span>
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-xs text-gray-400">{track.duration || 'MP3'}</span>
                      <button className="text-pink-500 hover:text-pink-400 text-sm font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Music; 