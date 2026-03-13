"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradient/Video Placeholder */}
      <div className="absolute inset-0 z-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black z-10" />
        {/* Placeholder for immersive video; using a complex animated CSS gradient as stand-in */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-cyan/20 via-black to-black" />
        <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-accent-purple/20 blur-[120px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-accent-cyan/10 blur-[100px] rounded-full animate-blob pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-neon mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-xs font-semibold tracking-widest uppercase text-white/90">
            Next-Gen Spatial Reality
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 text-white leading-tight"
        >
          Step Inside The <br className="hidden md:block" />
          <span className="gradient-text pr-2">Future of Space</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl font-light leading-relaxed"
        >
          We create premium 360° immersive Matterport digital twins that transform how the world experiences your physical spaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-12 items-center"
        >
          <Link
            href="/portfolio"
            className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full glass-neon px-8 font-medium text-white transition-all hover:scale-105"
          >
            <span className="mr-2">Explore Experiences</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
              <div className="relative h-full w-8 bg-white/20" />
            </div>
          </Link>
          
          <button className="group flex items-center gap-4 text-white hover:text-accent-cyan transition-colors">
            <div className="w-14 h-14 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]">
              <Play className="w-5 h-5 ml-1" />
            </div>
            <span className="font-semibold tracking-wide uppercase text-sm">Watch Showreel</span>
          </button>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-white/50 to-transparent absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
