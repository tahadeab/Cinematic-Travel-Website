/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const VideoBackground = ({ src, poster, overlayOpacity = 0.4 }) => {
    const videoRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.8; // Slight slow motion for cinematic feel
        }
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 bg-black">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full"
            >
                <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    src={src}
                    poster={poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={() => setIsLoaded(true)}
                />
            </motion.div>

            {/* Fallback/Poster if video not loaded yet */}
            {!isLoaded && (
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${poster})` }}
                />
            )}

            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black pointer-events-none"
                style={{ opacity: overlayOpacity }}
            />
        </div>
    );
};

export default VideoBackground;
