"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Hold opening scene for ~3.2s (+ 0.65s fade-out = ~3.85s total)
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "unset";
    }, 3200);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="fixed inset-0 z-100 flex items-center justify-center bg-white"
        >
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0, y: -30 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 px-6"
          >
            <div className="w-32 h-32 md:w-44 md:h-44 relative rounded-full overflow-hidden shadow-2xl ring-1 ring-black/5">
              <Image
                src="/official_logo.jpeg"
                alt="MTC Logo"
                fill
                sizes="(max-width: 768px) 128px, 176px"
                className="object-cover"
                priority
              />
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.55, duration: 1.6, ease: "easeInOut" }}
              className="h-0.5 bg-black mt-3 max-w-[220px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="text-xs font-bold uppercase tracking-[0.3em] text-gray-600 text-center"
            >
              Mumbai Tech Community
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.7 }}
              className="text-[11px] font-medium tracking-widest uppercase text-gray-400"
            >
              Learn • Ship • Connect
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
