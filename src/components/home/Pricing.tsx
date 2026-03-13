"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <section className="py-32 bg-black relative" id="pricing">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Pricing</span>
            </h2>
            <p className="text-white/60 text-lg">
              No hidden fees. Premium 3D capture services scaled to your space and requirements.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Basic */}
          <AnimatedSection delay={0}>
            <div className="glass-dark p-10 rounded-3xl h-full flex flex-col hover:border-white/20 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-2">Essential</h3>
              <p className="text-white/50 mb-8 border-b border-white/10 pb-8">Perfect for small retail spaces and apartments up to 2,000 sq ft.</p>
              
              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-black text-white">$499</span>
                <span className="text-white/40">/space</span>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {['Up to 2,000 sq ft', '48-hour delivery', '6 months hosting included', 'Standard 3D Tour Link', '10 Info Tags'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70">
                    <Check className="w-5 h-5 text-accent-cyan" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white hover:text-black transition-all">
                Select Essential
              </button>
            </div>
          </AnimatedSection>

          {/* Pro */}
          <AnimatedSection delay={0.1}>
            <div className="glass-neon p-10 rounded-3xl h-full flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-accent-cyan to-accent-purple text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
                Most Popular
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
              <p className="text-white/50 mb-8 border-b border-white/10 pb-8">Ideal for luxury real estate, hotels, and large showrooms.</p>
              
              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">$899</span>
                <span className="text-white/40">/space</span>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {['Up to 5,000 sq ft', '24-hour rush delivery available', '1 year hosting included', 'Custom Branded Tour', 'Unlimited Info Tags', '4K Print-Ready Photos'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <Check className="w-5 h-5 text-accent-purple" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all">
                Select Professional
              </button>
            </div>
          </AnimatedSection>

          {/* Enterprise */}
          <AnimatedSection delay={0.2}>
            <div className="glass-dark p-10 rounded-3xl h-full flex flex-col hover:border-white/20 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
              <p className="text-white/50 mb-8 border-b border-white/10 pb-8">Custom solutions for massive venues and multi-location brands.</p>
              
              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-black text-white">Custom</span>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {['10,000+ sq ft venues', 'Multi-location portfolios', 'Lifetime hosting options', 'API Integration', 'Google Street View Integration', 'Drone Capture Included'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70">
                    <Check className="w-5 h-5 text-accent-cyan" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white hover:text-black transition-all">
                Contact Sales
              </button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
