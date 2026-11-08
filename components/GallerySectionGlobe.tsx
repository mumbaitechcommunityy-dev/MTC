"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { GALLERY_PHOTOS } from "@/lib/data";
import { useAnimationFrame, AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";

// Duplicate photos to ensure a continuous dense ribbon
const photos = [
  ...GALLERY_PHOTOS, 
  ...GALLERY_PHOTOS, 
  ...GALLERY_PHOTOS,
].slice(0, 24);

export default function GallerySectionGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<typeof GALLERY_PHOTOS[0] | null>(null);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 650, isMobile: false });

  // Responsively track container dimensions to mathematically constrain the 3D path
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      const isMob = w < 640;
      const isTab = w < 1024;
      const h = isMob ? 500 : isTab ? 580 : 660;
      setDimensions({ width: w, height: h, isMobile: isMob });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Animate time continuously, but pause if a photo is selected
  useAnimationFrame((t, delta) => {
    if (!selectedPhoto) {
      // Slower, smoother loop
      setTime((prev) => prev + delta * 0.000035);
    }
  });

  // Calculate dynamic curve scaling factor based on actual screen width
  // At t=4.5 (the peak visible area), t^3 - 12t ≈ 37
  // We want max X to be ~40% of screen width so cards NEVER leave the screen
  const maxAvailableX = Math.min(dimensions.width * 0.38, 480);
  const amplitudeA = maxAvailableX / 38;

  return (
    <section 
      className="relative w-full bg-[#050608] overflow-hidden flex items-center justify-center border-t border-b border-white/[0.06]"
      style={{ height: `${dimensions.height}px` }}
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-[#08090d] to-black opacity-95" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-neon/[0.04] blur-3xl rounded-full" />
      
      {/* Title overlay - Responsive font & spacing */}
      <div className="absolute top-8 sm:top-12 left-0 w-full z-20 text-center px-4 pointer-events-none">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.06] border border-white/[0.1] text-white/80 mb-2">
          <Sparkles className="w-3 h-3 text-neon" />
          <span>Community Highlights</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-white tracking-wide">
          THE MTC <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-white to-gray-400">GALLERY</span>
        </h2>
        <p className="text-white/50 text-xs sm:text-sm tracking-widest uppercase font-semibold mt-1">
          {dimensions.isMobile ? "Tap memories to expand" : "Hover or click memories to explore"}
        </p>
      </div>

      {/* Container for the 3D ribbon */}
      <div 
        ref={containerRef} 
        className="relative z-10 w-full h-full flex items-center justify-center overflow-hidden"
        style={{ perspective: dimensions.isMobile ? "800px" : "1200px" }}
      >
        {photos.map((photo, i) => {
          // Calculate position along the loop
          const offset = i / photos.length;
          const p = (time + offset) % 1; // 0 to 1
          
          // S-curve distribution
          const mappedP = Math.sin((p - 0.5) * Math.PI) * 0.5 + 0.5;
          
          // Map to parameter 't' from -5.5 to 5.5
          const t = (mappedP - 0.5) * 11;

          // Mathematically bounded curve
          const rawCurveX = t * t * t - 12 * t;
          const x = amplitudeA * rawCurveX;
          
          // Dynamic vertical positioning: stays cleanly between title (top) and footer bounds
          const yBase = dimensions.isMobile ? 50 : 65;
          const ySpread = dimensions.isMobile ? 180 : 260;
          const y = -ySpread / (1 + 0.22 * t * t) + yBase; 
          
          // Depth
          const z = t * (dimensions.isMobile ? 28 : 42);

          // Calculate derivatives to find the tangent angle
          const dy = (200 * t) / Math.pow(1 + 0.22 * t * t, 2);
          const dx = amplitudeA * (3 * t * t - 12);
          let angle = Math.atan2(dy, dx) * (180 / Math.PI);
          
          // Keep photos upright
          if (angle > 90) angle -= 180;
          if (angle < -90) angle += 180;
          
          const rotateZ = angle * (dimensions.isMobile ? 0.35 : 0.5);
          const rotateY = t * (dimensions.isMobile ? 2.5 : 3.8);

          // Smooth fade in and out at far bounds
          let opacity = 1;
          if (Math.abs(t) > 4.0) {
            opacity = Math.max(0, 1 - (Math.abs(t) - 4.0) / 1.4);
          }

          // Responsive scale factor
          const baseScale = dimensions.isMobile ? 0.8 : 1.0;
          const scale = baseScale * (1 + (z / 1200));

          return (
            <div
              key={`${photo.id}-${i}`}
              className="absolute top-1/2 left-1/2 group cursor-pointer will-change-transform"
              onClick={() => setSelectedPhoto(photo)}
              style={{
                transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                opacity,
                zIndex: Math.round(z + 1000),
                transition: "opacity 0.15s ease-out"
              }}
            >
              {/* Responsive Polaroid Card: fits screen cleanly on mobile and desktop */}
              <div className="bg-white p-2 sm:p-2.5 pb-7 sm:pb-9 shadow-2xl rounded-sm w-36 sm:w-44 md:w-48 h-44 sm:h-52 md:h-56 transition-transform duration-300 ease-out hover:scale-115 hover:z-[9999] hover:shadow-[0_15px_40px_rgba(57,255,20,0.25)] border border-gray-100">
                <div className="relative w-full h-full overflow-hidden bg-gray-900 rounded-xs">
                  <Image 
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 150px, (max-width: 1024px) 180px, 200px"
                    className="object-cover filter grayscale contrast-105 group-hover:grayscale-0 transition-all duration-500 ease-in-out"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Overlay for Selected Photo */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.85, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white p-3 pb-10 sm:p-5 sm:pb-16 shadow-2xl rounded-sm max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-video sm:aspect-16/10 bg-gray-900 rounded-xs overflow-hidden">
                <Image 
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-6 text-center text-black font-display text-xl sm:text-2xl md:text-3xl tracking-tight">
                {selectedPhoto.alt}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
