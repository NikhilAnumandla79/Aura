"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize, Share2 } from "lucide-react";

interface MatterportViewerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url?: string;
}

export function MatterportViewer({ isOpen, onClose, title, url }: MatterportViewerProps) {
  const embedUrl = url || "https://my.matterport.com/show/?m=JrwZQyG4b8a&play=1";

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
        >
          {/* Header Bar */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/80 to-transparent z-10 flex items-center justify-between px-6 lg:px-12">
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full glass text-xs font-semibold text-white tracking-wider uppercase">Live 3D Tour</span>
              <h3 className="text-white font-bold text-lg md:text-xl hidden md:block">{title}</h3>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
                <Maximize className="w-4 h-4" />
              </button>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-accent-cyan hover:border-accent-cyan hover:text-black transition-colors ml-4"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300, delay: 0.1 }}
            className="w-full h-full md:w-[90vw] md:h-[85vh] md:rounded-2xl overflow-hidden mt-10 md:mt-0 relative shadow-[0_0_50px_rgba(14,165,233,0.15)] border border-white/10"
          >
            {/* Loading Spinner */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 -z-10">
              <div className="w-12 h-12 border-4 border-white/10 border-t-accent-cyan rounded-full animate-spin" />
            </div>

            <iframe
              src={embedUrl}
              frameBorder="0"
              allowFullScreen
              allow="vr"
              className="w-full h-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
