"use client";

import { motion } from "framer-motion";

const brands = [
  "Hilton", "Marriott", "Sotheby's", "CBRE", "LVMH", "Tesla", "Nike", "WeWork"
];

export function TrustedBy() {
  return (
    <section className="py-20 bg-black overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 mb-10 text-center">
        <p className="text-white/40 text-sm font-semibold tracking-widest uppercase">Trusted by Visionary Brands</p>
      </div>
      
      <div className="relative flex max-w-[100vw] overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
        
        <motion.div
          className="flex whitespace-nowrap items-center gap-16 md:gap-32 px-10"
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {/* Double array for infinite seamless scroll */}
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div key={i} className="text-2xl md:text-4xl font-black text-white/10 hover:text-white/40 transition-colors uppercase tracking-tight">
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
