import React, { useState, useEffect } from 'react';
import FullScreenSection from './components/FullScreenSection';
import VideoBackground from './components/VideoBackground';
import AnimatedText from './components/AnimatedText';
import ScrollNavigator from './components/ScrollNavigator';
import { motion } from 'framer-motion';

// Placeholder video URLs (using free stock footage sources or colors for now)
// In a real scenario, these would be the AI generated videos.
const SECTIONS = [
  {
    id: 'landing',
    title: 'Start',
    subtitle: 'Cinematic Travel',
    headline: 'My Top 5 Favorite Countries',
    video: 'https://cdn.coverr.co/videos/coverr-waves-crashing-on-beach-2656/1080p.mp4', // Waves
    poster: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2071&auto=format&fit=crop',
  },
  {
    id: 'japan',
    title: '01 Japan',
    location: 'Himeji Castle',
    description: 'Drifting cherry blossoms frame the ancient white heron castle.',
    video: 'https://cdn.coverr.co/videos/coverr-cherry-blossoms-in-wind-5248/1080p.mp4', // Cherry blossoms
    poster: 'https://images.unsplash.com/photo-1528360983277-13d9b152c6d1?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'portugal',
    title: '02 Portugal',
    location: 'Lisbon',
    description: 'Golden hour glow over terracotta rooftops and winding streets.',
    video: 'https://cdn.coverr.co/videos/coverr-lisbon-tram-4562/1080p.mp4', // Lisbon tram/city
    poster: 'https://images.unsplash.com/photo-1555881400-74d7acaacd81?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'italy',
    title: '03 Italy',
    location: 'Positano',
    description: 'Pastel cliffside homes glowing above the shimmering Mediterranean.',
    video: 'https://cdn.coverr.co/videos/coverr-amalfi-coast-4638/1080p.mp4', // Amalfi/Italy
    poster: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1887&auto=format&fit=crop',
  },
  {
    id: 'spain',
    title: '04 Spain',
    location: 'Alhambra',
    description: 'Deep shadows and intricate Moorish archways in the afternoon sun.',
    video: 'https://cdn.coverr.co/videos/coverr-seville-plaza-de-espana-4635/1080p.mp4', // Spain/Architecture
    poster: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'france',
    title: '05 France',
    location: 'Eze Village',
    description: 'Dramatic coastline views from the medieval village perched high above.',
    video: 'https://cdn.coverr.co/videos/coverr-nice-france-beach-4654/1080p.mp4', // France/Coast
    poster: 'https://images.unsplash.com/photo-1504730655509-4b9758a4bc79?q=80&w=2070&auto=format&fit=crop',
  }
];

function App() {
  const [activeSection, setActiveSection] = useState(0);

  // Intersection Observer to track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = SECTIONS.findIndex(s => s.id === entry.target.id.replace('section-', ''));
            if (index !== -1) setActiveSection(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    SECTIONS.forEach((_, index) => {
      const element = document.getElementById(`section-${index}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (index) => {
    const element = document.getElementById(`section-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-black text-white font-sans">
      <ScrollNavigator sections={SECTIONS} activeSection={activeSection} />

      {/* Landing Section */}
      <FullScreenSection id="section-0">
        <VideoBackground
          src={SECTIONS[0].video}
          poster={SECTIONS[0].poster}
          overlayOpacity={0.3}
        />

        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Left: Typography */}
            <div className="space-y-8">
              <AnimatedText>
                <h2 className="text-sm md:text-base tracking-widest-xl uppercase text-white/70 mb-4">
                  {SECTIONS[0].subtitle}
                </h2>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
                  {SECTIONS[0].headline}
                </h1>
              </AnimatedText>
            </div>

            {/* Right: Interactive List */}
            <div className="space-y-6 md:pl-12">
              {SECTIONS.slice(1).map((section, idx) => (
                <AnimatedText key={section.id} delay={0.2 + (idx * 0.1)}>
                  <button
                    onClick={() => scrollToSection(idx + 1)}
                    className="group flex items-center gap-6 w-full text-left hover:translate-x-4 transition-transform duration-500 ease-out"
                  >
                    <span className="text-xs font-mono text-white/50 group-hover:text-white transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="text-2xl md:text-4xl font-light tracking-wide group-hover:text-white/90 transition-colors">
                      {section.title.split(' ')[1]}
                    </span>
                    <span className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-white/50">
                      →
                    </span>
                  </button>
                </AnimatedText>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 text-xs tracking-widest uppercase"
        >
          Scroll to Explore
        </motion.div>
      </FullScreenSection>

      {/* Destination Sections */}
      {SECTIONS.slice(1).map((section, index) => (
        <FullScreenSection key={section.id} id={`section-${index + 1}`}>
          <VideoBackground
            src={section.video}
            poster={section.poster}
            overlayOpacity={0.4}
          />

          <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
            <AnimatedText>
              <span className="block text-sm tracking-widest-xl uppercase text-white/60 mb-6">
                Destination 0{index + 1}
              </span>
              <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-8">
                {section.location}
              </h2>
              <p className="text-lg md:text-2xl font-light text-white/80 leading-relaxed max-w-2xl mx-auto">
                {section.description}
              </p>
            </AnimatedText>
          </div>
        </FullScreenSection>
      ))}
    </div>
  );
}

export default App;
