// components/ProfessionalLoader.jsx
import { useRef, useEffect } from 'react';
import '../css/Loader.css';

const Loader = () => {  // Changed from "function Loader = () =>" to "const Loader = () =>"
    const bars = useRef([]);

    useEffect(() => { 
        const smoothStep = (t) => t * t * (3 - 2 * t);

        let startTime = null;
        const duration = 1800; // 1.8s per full cycle

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = smoothStep((elapsed % duration) / duration);

            bars.current.forEach((bar, i) => {``
                // Staggered wave with elastic easing
                const wavePos = (progress + i * 0.1) % 1;
                const height = 10 + 90 * Math.sin(wavePos * Math.PI);
                bar.style.height = `${height}%`;
                bar.style.opacity = 0.7 + 0.3 * Math.sin(wavePos * Math.PI);
            });

            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="pro-loader-container">
            <div className="pro-music-loader">
                <div className="soundwave">
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            ref={el => bars.current[i] = el}
                            className="bar"
                            style={{
                                '--delay': `${i * 0.1}s`,
                                '--base-color': `hsl(${270 + i * 10}, 80%, 65%)`
                            }}
                        />
                    ))}
                </div>
                <div className="pro-loader-text">Initializing Audio Subsystem</div>
            </div>
        </div>
    );
};

export default Loader;