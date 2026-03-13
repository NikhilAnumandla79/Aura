"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Camera, Layers, Box, Webhook } from "lucide-react";

const steps = [
  {
    icon: Camera,
    title: "1. Capture",
    description: "Our technicians scan your space using state-of-the-art Matterport Pro3 3D cameras for millimeter precision."
  },
  {
    icon: Layers,
    title: "2. Process",
    description: "The raw data is processed using advanced photogrammetry and AI to generate a high-fidelity 3D mesh."
  },
  {
    icon: Box,
    title: "3. Enhance",
    description: "We add interactive tags, multi-media content, and custom branding to the digital twin."
  },
  {
    icon: Webhook,
    title: "4. Deploy",
    description: "You receive a fully hosted, instantly shareable interactive 3D tour ready for web, mobile, and VR."
  }
];

export function Process() {
  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-purple/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              From Physical to <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Digital Reality</span>
            </h2>
            <p className="text-white/60 text-lg">
              Our streamlined end-to-end process ensures minimal disruption to your physical space while delivering maximum digital impact.
            </p>
          </div>
        </AnimatedSection>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-white/10 z-0">
            <div className="h-full bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-cyan w-full opacity-50" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.1} className="flex flex-col items-center text-center group">
                <div className="w-32 h-32 rounded-full glass mb-8 flex items-center justify-center relative group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_40px_rgba(14,165,233,0.3)]">
                  <div className="absolute inset-2 rounded-full border border-white/10 group-hover:border-accent-cyan/50 dashed-border transition-colors duration-500" />
                  <step.icon className="w-10 h-10 text-white/80 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-glow transition-all">{step.title}</h3>
                <p className="text-white/60 leading-relaxed">{step.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
