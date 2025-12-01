import React from 'react';

const FullScreenSection = ({ children, id, className = "" }) => {
    return (
        <section
            id={id}
            className={`relative w-full h-screen snap-start flex flex-col items-center justify-center overflow-hidden ${className}`}
        >
            {children}
        </section>
    );
};

export default FullScreenSection;
