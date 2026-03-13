"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Box, Home, Building2, Store, Plane } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Real Estate",
    description: "Immersive 3D tours for premium properties to accelerate sales.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: Building2,
    title: "Hospitality",
    description: "Showcase hotels, resorts, and venues with digital twin technology.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Store,
    title: "Retail Spaces",
    description: "Virtual shopping experiences that bridge physical and digital.",
    color: "from-emerald-500 to-teal-400"
  },
  {
    icon: Plane,
    title: "Drone Capture",
    description: "Cinematic aerial videography mapped onto your 3D models.",
    color: "from-orange-500 to-amber-400"
  }
];

export function ServicesPreview() {
  return (
    <section className="relative py-32 bg-black/50" id="services">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Spatial Solutions for <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Every Industry</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
              We leverage cutting-edge Matterport Pro3 cameras and custom WebGL to deliver experiences that static photos simply cannot match.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="group h-full glass-dark p-8 rounded-3xl hover:bg-white/5 transition-all duration-500 border-white/5 hover:border-accent-cyan/30 flex flex-col items-start relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700 rounded-full`} />
                
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/10 relative">
                  <service.icon className="w-6 h-6 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-white/50 relative z-10" />
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-glow transition-all">{service.title}</h3>
                <p className="text-white/50 leading-relaxed flex-grow">{service.description}</p>
                
                <div className="mt-8 flex items-center text-accent-cyan opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  <span className="text-sm font-semibold uppercase tracking-wider mr-2">Learn More</span>
                  <div className="w-6 h-[1px] bg-accent-cyan"></div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
