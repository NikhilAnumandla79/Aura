"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Play, ArrowRight, Fullscreen } from "lucide-react";
import { MatterportViewer } from "@/components/portfolio/MatterportViewer";

const demos = [
  {
    title: "Luxury Penthouse",
    location: "New York, NY",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop",
    color: "from-accent-cyan",
    url: "https://my.matterport.com/show/?m=oCipEh8jqPy"
  },
  {
    title: "Boutique Hotel",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop",
    color: "from-accent-purple",
    url: "https://my.matterport.com/show/?m=B2R5xW6Lq2k"
  },
  {
    title: "Flagship Retail",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop",
    color: "from-emerald-400",
    url: "https://my.matterport.com/show/?m=L4w9wPZ6R7u"
  }
];

export function LiveDemos() {
  const [activeDemo, setActiveDemo] = useState<number | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState({ title: "", url: "" });

  const openViewer = (title: string, url: string) => {
    setSelectedDemo({ title, url });
    setViewerOpen(true);
  };

  return (
    <section className="py-32 bg-black relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-accent-cyan/5 blur-[150px] pointer-events-none rounded-[100%]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Experience it <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Live</span>
              </h2>
              <p className="text-white/60 text-lg">
                Explore our latest digital twins. Click any project to load the interactive 3D space directly in your browser.
              </p>
            </div>
            <Link href="/portfolio" className="flex items-center gap-2 text-accent-cyan hover:text-white transition-colors group">
              <span className="font-semibold uppercase tracking-wider text-sm">View Full Portfolio</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {demos.map((demo, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div 
                className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer"
                onMouseEnter={() => setActiveDemo(index)}
                onMouseLeave={() => setActiveDemo(null)}
                onClick={() => openViewer(demo.title, demo.url)}
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${demo.image})` }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                <div className={`absolute inset-0 bg-gradient-to-t ${demo.color} to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-500 mix-blend-overlay`} />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Top tags */}
                  <div className="flex justify-between items-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <span className="px-3 py-1 rounded-full glass text-xs font-semibold text-white tracking-wider uppercase">
                      3D Tour
                    </span>
                    <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
                      <Fullscreen className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Play Button - Center */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className={`w-20 h-20 rounded-full glass flex items-center justify-center transition-all duration-500 ${activeDemo === index ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
                      <Play className="w-8 h-8 text-white ml-2" />
                    </div>
                  </div>

                  {/* Bottom Text */}
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-accent-cyan font-semibold text-sm tracking-widest uppercase mb-2">
                      {demo.location}
                    </p>
                    <h3 className="text-2xl font-bold text-white group-hover:text-glow transition-all">
                      {demo.title}
                    </h3>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <MatterportViewer 
        isOpen={viewerOpen} 
        onClose={() => setViewerOpen(false)} 
        title={selectedDemo.title} 
        url={selectedDemo.url}
      />
    </section>
  );
}
