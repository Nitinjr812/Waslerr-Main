import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, User, Search, Menu, X, Star, ArrowRight, Play, Heart, Eye, Music, Disc, Mic2, Album } from 'lucide-react';
import Navbar from '../components/Navbar';
import FeaturedAlbumsSection from '../components/FeaturedAlbum';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
    const [animatedSections, setAnimatedSections] = useState(new Set());
    const observerRef = useRef(null);


    const genres = [
        { name: "Akashic Fields", icon: Music, count: "45 albums" },
        { name: "Desire Codes", icon: Disc, count: "32 albums" },
        { name: "Custom Request", icon: Mic2, count: "28 albums" },
    ];



    // Scroll animation observer
    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !animatedSections.has(entry.target.id)) {
                        setAnimatedSections(prev => new Set([...prev, entry.target.id]));
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elementsToObserve = document.querySelectorAll('[data-animate]');
        elementsToObserve.forEach((el) => {
            observerRef.current.observe(el);
        });

        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [animatedSections]);
    const go = useNavigate()
    const navigate = () => {
        go("/music")
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-emerald-900 text-white overflow-x-hidden">
            {/* Navigation */}
            <Navbar />

            {/* Hero Section with rings - fully responsive */}
            <section id='home' className="relative h-[100vh] min-h-[500px] md:min-h-[600px] md:h-screen flex items-center justify-center overflow-hidden">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-black to-emerald-900/40 animate-gradient-shift"></div>

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={`particle-${i}`}
                            className="absolute w-1 h-1 bg-emerald-400/60 rounded-full animate-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 10}s`,
                                animationDuration: `${Math.random() * 15 + 10}s`,
                            }}
                        ></div>
                    ))}
                </div>

                {/* 3D Orb Container with rings - optimized for mobile */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-0 pointer-events-none">
                    {/* Desktop Orb with rings */}
                    <div className="hidden md:block relative w-64 h-64 lg:w-80 lg:h-80">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/50 to-violet-600/40 blur-xl animate-pulse-glow"></div>
                        {/* ENHANCED RINGS */}
                        {[0, 1, 2, 3].map((i) => (
                            <div
                                key={`d-ring-${i}`}
                                className="absolute inset-0 rounded-full border-[1px] animate-ring-spin"
                                style={{
                                    borderColor: `rgba(${i % 2 === 0 ? '16, 185, 129' : '139, 92, 246'}, ${0.4 - i * 0.08})`,
                                    transform: `scale(${1 + i * 0.25}) rotateZ(${i * 25}deg)`,
                                    animation: `ring-spin ${12 - i * 2}s linear infinite`,
                                    boxShadow: `0 0 ${20 + i * 5}px rgba(${i % 2 === 0 ? '16, 185, 129' : '139, 92, 246'}, ${0.4 - i * 0.08})`,
                                }}
                            ></div>
                        ))}
                        {/* Enhanced orbiting dots */}
                        {[...Array(16)].map((_, i) => (
                            <div
                                key={`d-dot-${i}`}
                                className="absolute w-2 h-2 rounded-full animate-orbit-glow"
                                style={{
                                    backgroundColor: i % 2 === 0 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(139, 92, 246, 0.8)',
                                    top: `${50 + Math.sin(i * 0.4) * 35}%`,
                                    left: `${50 + Math.cos(i * 0.4) * 35}%`,
                                    animation: `orbit-enhanced ${Math.random() * 15 + 8}s linear infinite`,
                                    animationDelay: `${i * 0.4}s`,
                                    boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(16, 185, 129, 0.6)' : 'rgba(139, 92, 246, 0.6)'}`,
                                }}
                            ></div>
                        ))}
                    </div>

                    {/* Mobile Orb with rings (simplified but still beautiful) */}
                    <div className="md:hidden relative w-48 h-48 sm:w-56 sm:h-56">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/50 to-violet-600/40 blur-lg animate-pulse-glow"></div>
                        {/* MOBILE RINGS */}
                        {[0, 1, 2].map((i) => (
                            <div
                                key={`m-ring-${i}`}
                                className="absolute inset-0 rounded-full border-[1px]"
                                style={{
                                    borderColor: `rgba(${i % 2 === 0 ? '16, 185, 129' : '139, 92, 246'}, ${0.4 - i * 0.1})`,
                                    transform: `scale(${1 + i * 0.2}) rotateZ(${i * 20}deg)`,
                                    animation: `ring-spin ${15 - i * 3}s linear infinite`,
                                    boxShadow: `0 0 ${10 + i * 4}px rgba(${i % 2 === 0 ? '16, 185, 129' : '139, 92, 246'}, ${0.3 - i * 0.08})`,
                                }}
                            ></div>
                        ))}
                        {/* Fewer dots for mobile */}
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={`m-dot-${i}`}
                                className="absolute w-1.5 h-1.5 rounded-full"
                                style={{
                                    backgroundColor: i % 2 === 0 ? 'rgba(16, 185, 129, 0.7)' : 'rgba(139, 92, 246, 0.7)',
                                    top: `${50 + Math.sin(i * 0.8) * 30}%`,
                                    left: `${50 + Math.cos(i * 0.8) * 30}%`,
                                    animation: `orbit-enhanced ${Math.random() * 12 + 6}s linear infinite`,
                                    animationDelay: `${i * 0.5}s`,
                                    boxShadow: `0 0 6px ${i % 2 === 0 ? 'rgba(16, 185, 129, 0.5)' : 'rgba(139, 92, 246, 0.5)'}`,
                                }}
                            ></div>
                        ))}
                    </div>

                    {/* Enhanced Light Trails */}
                    <div className="absolute inset-0 overflow-hidden">
                        {/* Desktop trails */}
                        <div className="hidden md:block">
                            {[...Array(8)].map((_, i) => (
                                <div
                                    key={`d-trail-${i}`}
                                    className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full animate-trail-glow"
                                    style={{
                                        backgroundColor: i % 2 === 0 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(139, 92, 246, 0.4)',
                                        transform: `rotate(${i * 45}deg) translateY(-180px)`,
                                        animation: `trail-enhanced ${Math.random() * 10 + 6}s linear infinite`,
                                        animationDelay: `${i * 0.25}s`,
                                        boxShadow: `0 0 4px ${i % 2 === 0 ? 'rgba(16, 185, 129, 0.6)' : 'rgba(139, 92, 246, 0.6)'}`,
                                    }}
                                ></div>
                            ))}
                        </div>
                        {/* Mobile trails */}
                        <div className="md:hidden">
                            {[...Array(4)].map((_, i) => (
                                <div
                                    key={`m-trail-${i}`}
                                    className="absolute top-1/2 left-1/2 w-0.5 h-0.5 rounded-full"
                                    style={{
                                        backgroundColor: i % 2 === 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                                        transform: `rotate(${i * 90}deg) translateY(-120px)`,
                                        animation: `trail-enhanced ${Math.random() * 10 + 6}s linear infinite`,
                                        animationDelay: `${i * 0.4}s`,
                                        boxShadow: `0 0 3px ${i % 2 === 0 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(139, 92, 246, 0.4)'}`,
                                    }}
                                ></div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Background image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 md:opacity-10">
                    <img
                        src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=800&fit=crop"
                        alt="Album cover"
                        className="w-full h-full object-cover blur-xl scale-110"
                        loading="lazy"
                    />
                </div>
                <div className="relative z-20 text-center max-w-4xl mx-auto px-4 w-full">
                    <h1 className="text-5xl xs:text-6xl sm:text-6xl md:text-7xl font-bold mb-3 sm:mb-6 animate-title-glow">
                        <span className="bg-gradient-to-r from-emerald-300 via-violet-300 to-emerald-300 bg-clip-text text-transparent animate-gradient-text">
                            House of Waslerr
                        </span>
                    </h1>

                    <p className="text-base sm:text-2xl md:text-3xl lg:text-3xl text-gray-300 mb-6 sm:mb-10 animate-slide-up-smooth px-2 sm:px-4 leading-tight sm:leading-normal">
                        Shrine Of Akashic Fields & Desire Codes
                    </p>

                    {/* Enhanced CTA Button */}
                    <div className="flex justify-center">
                        <button onClick={navigate} className="relative group overflow-hidden bg-gradient-to-r from-emerald-500 via-violet-600 to-emerald-500 hover:from-emerald-400 hover:via-violet-500 hover:to-emerald-400 text-white px-6 py-3 sm:px-10 sm:py-4 md:px-12 md:py-5 rounded-full font-bold text-base sm:text-xl md:text-2xl transition-all duration-500 transform hover:scale-110 hover:shadow-2xl flex items-center justify-center space-x-2 sm:space-x-3 animate-button-glow">
                            <span className="relative z-10">  Symphonies</span>
                            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-violet-500 to-emerald-400 opacity-0 group-hover:opacity-100 blur-md animate-pulse-glow transition-all duration-500"></span>
                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-violet-500 animate-gradient-shift opacity-20"></span>
                        </button>
                    </div>
                </div>

                {/* Enhanced scroll indicator */}
                <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="animate-bounce-smooth">
                        <div className="w-6 h-10 sm:w-7 sm:h-12 md:w-8 md:h-12 border-2 border-emerald-400/60 rounded-full flex justify-center pt-2 backdrop-blur-sm bg-emerald-400/5">
                            <div className="w-1.5 h-2 sm:w-2 sm:h-3 bg-gradient-to-b from-emerald-400 to-violet-400 rounded-full animate-pulse-glow"></div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Categories Section - Now Genres */}
            <section
                id="genres"
                data-animate
                className={`py-12 sm:py-20 transition-all duration-1000 transform ${animatedSections.has('genres') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 animate-title-glow">
                            <span className="bg-gradient-to-r from-emerald-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">

                            </span>
                        </h2>
                        <p className="text-gray-400 text-base sm:text-lg animate-fade-in-up">   </p>
                    </div>

                    {/* Categories Section - Now Genres */}
                    <section
                        id="genres"
                        data-animate
                        className={`py-12 sm:py-20 transition-all duration-1000 transform ${animatedSections.has('genres') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                            {/* Updated grid - vertical on mobile, horizontal on desktop */}
                            <div className="grid mb-7 grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                                {genres.map((genre, index) => (
                                    <div
                                        key={index}
                                        className="group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-emerald-400/30 transition-all duration-700 transform hover:scale-[1.02] hover:shadow-2xl cursor-pointer backdrop-blur-sm overflow-hidden"
                                        style={{
                                            animationDelay: `${index * 0.1}s`
                                        }}
                                    >
                                        {/* Animated background for card only */}
                                        <div className="absolute inset-0 z-0 overflow-hidden">
                                            <div className="absolute w-full h-full bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2110&auto=format')] bg-cover opacity-40 group-hover:opacity-70 transition-opacity duration-500"></div>
                                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-transparent to-violet-900/30"></div>
                                            {[...Array(5)].map((_, i) => (
                                                <div
                                                    key={`particle-${i}`}
                                                    className="absolute w-2 h-2 rounded-full bg-emerald-400/20 animate-float"
                                                    style={{
                                                        left: `${Math.random() * 100}%`,
                                                        top: `${Math.random() * 100}%`,
                                                        animationDelay: `${Math.random() * 5}s`,
                                                        animationDuration: `${Math.random() * 15 + 10}s`,
                                                    }}
                                                ></div>
                                            ))}
                                        </div>

                                        {/* Card content */}
                                        <div className="relative z-10 text-center">

                                            <h3 className="font-bold  p-7 h-25 text-sm sm:text-lg mb-1 sm:mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                                                {genre.name}
                                            </h3>
                                            <p className="text-white font-bold text-xs sm:text-sm group-hover:text-white font-bold transition-colors duration-300">{genre.count}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </section>

            {/* Featured Albums */}
            <FeaturedAlbumsSection />

            {/* Features Section - Updated for Music */}
            <section
                id="features"
                data-animate
                className={`py-12 sm:py-20 bg-gradient-to-r from-gray-900/90 to-black/90 backdrop-blur-sm transition-all duration-1000 transform ${animatedSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        <div className="text-center group animate-card-float" style={{ animationDelay: '0s' }}>
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-emerald-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-emerald-500/50">
                                <Music className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-emerald-400 transition-colors duration-300">Original Compositions</h3>
                            <p className="text-gray-400 text-sm sm:text-base group-hover:text-violet-300 transition-colors duration-300">100% unique music crafted</p>
                        </div>

                        <div className="text-center group animate-card-float" style={{ animationDelay: '0.2s' }}>
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-emerald-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-violet-500/50">
                                <Disc className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-emerald-400 transition-colors duration-300">High Quality</h3>
                            <p className="text-gray-400 text-sm sm:text-base group-hover:text-violet-300 transition-colors duration-300">Studio-grade audio files in multiple formats</p>
                        </div>

                        <div className="text-center group animate-card-float" style={{ animationDelay: '0.4s' }}>
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-emerald-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-emerald-500/50">
                                <Mic2 className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-emerald-400 transition-colors duration-300">Direct Support</h3>
                            <p className="text-gray-400 text-sm sm:text-base group-hover:text-violet-300 transition-colors duration-300">Connect directly with the artist</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enhanced Newsletter Section */}
            <section className="py-12 sm:py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-violet-900/20"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 animate-title-glow">
                        <span className="bg-gradient-to-r from-emerald-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
                            Join the Community
                        </span>
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 animate-fade-in-up">Get updates on new releases and exclusive content</p>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email..."
                            className="flex-1 px-4 sm:px-6 py-3 bg-gray-800/80 border border-gray-700/50 rounded-lg focus:outline-none focus:border-emerald-500 focus:shadow-lg focus:shadow-emerald-500/20 text-white text-sm sm:text-base backdrop-blur-sm transition-all duration-300"
                        />
                        <button className="bg-gradient-to-r from-emerald-500 via-violet-500 to-emerald-500 hover:from-emerald-400 hover:via-violet-400 hover:to-emerald-400 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-500 transform hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30 animate-button-glow">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                @keyframes slide-up {
                    from { opacity: 0; transform: translateY(50px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes slide-up-smooth {
                    0% { opacity: 0; transform: translateY(40px) scale(0.9); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                
                @keyframes pulse {
                    0% { opacity: 0.4; transform: scaleY(0.6); }
                    50% { opacity: 1; transform: scaleY(1.2); }
                    100% { opacity: 0.7; transform: scaleY(0.8); }
                }
                
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                @keyframes gradient-shift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }

                @keyframes gradient-text {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                @keyframes music-bar {
                    0%, 100% { height: 20%; }
                    50% { height: 80%; }
                }
                
                @keyframes music-bar-short {
                    0%, 100% { height: 60%; }
                    50% { height: 30%; }
                }
                
                @keyframes music-bar-medium {
                    0%, 100% { height: 40%; }
                    50% { height: 80%; }
                }
                
                @keyframes pulse-slow {
                    0% { transform: scale(1); opacity: 0.7; }
                    50% { transform: scale(1.05); opacity: 0.4; }
                    100% { transform: scale(1); opacity: 0.7; }
                }

                @keyframes pulse-glow {
                    0% { transform: scale(1); opacity: 0.6; filter: blur(20px); }
                    50% { transform: scale(1.1); opacity: 0.9; filter: blur(25px); }
                    100% { transform: scale(1); opacity: 0.6; filter: blur(20px); }
                }

                @keyframes title-glow {
                    0% { filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.3)); }
                    50% { filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.4)); }
                    100% { filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.3)); }
                }

                @keyframes button-glow {
                    0% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
                    50% { box-shadow: 0 0 30px rgba(139, 92, 246, 0.4); }
                    100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
                }

                @keyframes card-float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-5px); }
                    100% { transform: translateY(0px); }
                }

                @keyframes bounce-smooth {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }

                @keyframes float {
                    0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
                }

                @keyframes ring-spin {
                    from { transform: rotate(0deg) scale(1); filter: hue-rotate(0deg); }
                    to { transform: rotate(360deg) scale(1); filter: hue-rotate(360deg); }
                }

                @keyframes orbit-enhanced {
                    0% { 
                        transform: rotate(0deg) translateX(50px) rotate(0deg); 
                        opacity: 0.6;
                        filter: blur(0px);
                    }
                    50% { 
                        opacity: 1;
                        filter: blur(1px);
                    }
                    100% { 
                        transform: rotate(360deg) translateX(50px) rotate(-360deg); 
                        opacity: 0.6;
                        filter: blur(0px);
                    }
                }

                @keyframes orbit-glow {
                    0% { 
                        transform: rotate(0deg) translateX(40px) rotate(0deg); 
                        box-shadow: 0 0 6px currentColor;
                    }
                    50% { 
                        box-shadow: 0 0 15px currentColor;
                    }
                    100% { 
                        transform: rotate(360deg) translateX(40px) rotate(-360deg); 
                        box-shadow: 0 0 6px currentColor;
                    }
               `}</style>
        </div>
    );
};

export default Home;