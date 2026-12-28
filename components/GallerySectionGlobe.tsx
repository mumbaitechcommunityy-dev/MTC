"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { GALLERY_PHOTOS } from "@/lib/data";
import { useAnimationFrame, AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

// 32 photos for a rich, dense ribbon flow
const photos = [
  ...GALLERY_PHOTOS, 
  ...GALLERY_PHOTOS, 
  ...GALLERY_PHOTOS, 
  ...GALLERY_PHOTOS
].slice(0, 32);

export default function GallerySectionGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<typeof GALLERY_PHOTOS[0] | null>(null);
  const [windowWidth, setWindowWidth] = useState(1200);

  // Track window width to dynamically scale ribbon curvature
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close photo modal on Escape key
  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  // Animate time continuously, but pause if a photo is selected
  useAnimationFrame((t, delta) => {
    if (!selectedPhoto) {
      setTime((prev) => prev + delta * 0.000032); // Perfectly paced infinite ribbon loop
    }
  });

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  // Responsive amplitude so the ribbon curve loops inside the screen on any device
  const A = isMobile ? 8 : isTablet ? 13 : 18;
  const yMultiplier = isMobile ? 0.62 : isTablet ? 0.82 : 1.0;
  const zMultiplier = isMobile ? 30 : isTablet ? 38 : 45;

  return (
    <section
      className="relative w-full h-[680px] sm:h-[780px] md:h-[880px] bg-black overflow-hidden flex items-center justify-center"
    >
      {/* Background styling for the dark gallery look */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-gray-950 via-black to-black opacity-95" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-neon/[0.04] blur-3xl rounded-full" />
      
      {/* Title overlay shifted higher so it sits cleanly above the ribbon */}
      <div className="absolute top-4 sm:top-5 md:top-6 left-0 w-full z-20 text-center px-4 pointer-events-none">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-white mb-1 sm:mb-1.5 tracking-tight">
          THE MTC <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-white to-gray-500">GALLERY</span>
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm tracking-widest uppercase font-bold">
          {isMobile ? "Tap memories to bring them to life" : "Hover over memories to bring them to life"}
        </p>
      </div>

      {/* Container for the 3D ribbon */}
      <div 
        ref={containerRef} 
        className="relative z-10 w-full max-w-7xl mx-auto h-full flex items-center justify-center"
        style={{ perspective: isMobile ? "850px" : "1200px" }}
      >
        {photos.map((photo, i) => {
          // Calculate position along the loop
          const offset = i / photos.length;
          const p = (time + offset) % 1; // 0 to 1
          
          // Apply S-curve mapping to 'p' to distribute photos evenly along the curve
          const mappedP = Math.sin((p - 0.5) * Math.PI) * 0.5 + 0.5;
          
          // Map to parameter 't' from -6 to 6
          const t = (mappedP - 0.5) * 12;

          // Parametric equations for the awareness ribbon
          const x = A * (t * t * t - 12 * t);
          // Shifted down to avoid overlapping the title
          const y = (-600 / (1 + 0.2 * t * t) + 380) * yMultiplier; 
          const z = t * zMultiplier; // Depth to allow overlapping without z-fighting

          // Calculate derivatives to find the tangent angle along the ribbon
          const dy = ((240 * t) / Math.pow(1 + 0.2 * t * t, 2)) * yMultiplier;
          const dx = A * (3 * t * t - 12);
          let angle = Math.atan2(dy, dx) * (180 / Math.PI);
          
          // Keep photos generally upright (don't let them flip upside down)
          if (angle > 90) angle -= 180;
          if (angle < -90) angle += 180;
          
          // Dampen the rotation slightly for a more natural floating ribbon look
          const rotateZ = angle * 0.6;
          const rotateY = t * 4; // 3D twist along the ribbon

          // Smooth fade in and out at the far edges of the ribbon so it never looks cut off
          let opacity = 1;
          if (Math.abs(t) > 3.8) {
            opacity = Math.max(0, 1 - (Math.abs(t) - 3.8) / 1.0);
          }

          // Scale down slightly as they move into the distance
          const depthScale = isMobile ? 0.8 : 1.0;
          const scale = depthScale * (1 + (z / 1100));

          return (
            <div
              key={`${photo.id}-${i}`}
              className="absolute top-1/2 left-1/2 group cursor-pointer will-change-transform"
              onClick={() => setSelectedPhoto(photo)}
              style={{
                transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                opacity,
                zIndex: Math.round(z + 1000),
                transition: "opacity 0.1s linear"
              }}
            >
              {/* Responsive Polaroid styling */}
              <div className="bg-white p-2 sm:p-2.5 md:p-3 pb-8 sm:pb-9 md:pb-10 shadow-2xl rounded-xs w-36 sm:w-44 md:w-48 h-44 sm:h-52 md:h-56 transition-transform duration-500 ease-out hover:scale-125 hover:z-[9999] hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)]">
                <div className="relative w-full h-full overflow-hidden bg-gray-900 rounded-xs">
                  <Image 
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 150px, (max-width: 1024px) 180px, 200px"
                    className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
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
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-6 right-6 sm:top-8 sm:right-8 text-white/70 hover:text-white transition-colors p-2"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white p-3 pb-12 sm:p-5 sm:pb-20 md:p-6 md:pb-24 shadow-2xl rounded-xs max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-video bg-gray-900 rounded-xs overflow-hidden">
                <Image 
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  unoptimized
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-6 md:mt-8 text-center text-black font-display text-xl sm:text-2xl md:text-3xl">
                {selectedPhoto.alt}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
