import React from 'react';
import { motion } from 'framer-motion';

const ScrollNavigator = ({ sections, activeSection }) => {
    const scrollToSection = (index) => {
        const element = document.getElementById(`section-${index}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
            {sections.map((section, index) => (
                <button
                    key={index}
                    onClick={() => scrollToSection(index)}
                    className="group relative flex items-center justify-end"
                    aria-label={`Scroll to ${section.title}`}
                >
                    <span className="absolute right-8 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap tracking-widest uppercase">
                        {section.title}
                    </span>
                    <div
                        className={`w-2 h-2 rounded-full transition-all duration-500 ${activeSection === index
                                ? 'bg-white scale-125'
                                : 'bg-white/30 hover:bg-white/60'
                            }`}
                    />
                </button>
            ))}
        </div>
    );
};

export default ScrollNavigator;
