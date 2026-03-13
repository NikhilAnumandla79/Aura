"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  { title: "Zaha Hadid Architecture", category: "Commercial", size: "col-span-1 md:col-span-2 row-span-2", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" },
  { title: "Minimalist Villa", category: "Residential", size: "col-span-1", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop" },
  { title: "Modern Art Museum", category: "Public Space", size: "col-span-1", img: "https://images.unsplash.com/photo-1518998053401-878c735c084e?q=80&w=1000&auto=format&fit=crop" },
  { title: "Tech Campus", category: "Corporate", size: "col-span-1", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" },
  { title: "Luxury Resort", category: "Hospitality", size: "col-span-1", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop" },
];

export function PortfolioPreview() {
  return (
    <section className="py-32 bg-black relative">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white max-w-2xl">
              Captured <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Masterpieces</span>
            </h2>
            <Link href="/portfolio" className="group flex items-center gap-2 text-white hover:text-accent-cyan transition-colors">
              <span className="font-semibold uppercase tracking-wider text-sm">View All Projects</span>
              <div className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:bg-accent-cyan group-hover:text-black transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
          {projects.map((project, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className={`${project.size}`}>
              <Link href="/portfolio" className="block relative w-full h-full rounded-2xl overflow-hidden group">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.img})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center justify-between mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="text-accent-cyan text-xs font-bold uppercase tracking-wider">{project.category}</span>
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-0 text-glow">{project.title}</h3>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
