"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The 3D scanning from Aura transformed how we market our flagship properties. Engagement is up 300%.",
    author: "Sarah Jenkins",
    role: "Marketing Director, Sotheby's",
    company: "Sotheby's International Realty"
  },
  {
    quote: "Our guests now explore the resort before they arrive. It's the ultimate 'try before you buy' for hospitality.",
    author: "Michael Chen",
    role: "VP of Digital, Hilton Hotels",
    company: "Hilton"
  },
  {
    quote: "Aura's team was professional, fast, and the final digital twin is stunningly realistic.",
    author: "David Ross",
    role: "Facilities Manager",
    company: "WeWork"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-black relative">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Clients Say</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-dark p-10 rounded-3xl h-full flex flex-col relative group hover:border-accent-cyan/30 transition-all duration-500">
                <Quote className="w-10 h-10 text-white/10 absolute top-8 right-8 group-hover:text-accent-cyan/20 transition-colors duration-500" />
                
                <p className="text-white/80 text-lg leading-relaxed mb-8 relative z-10 italic">
                  "{t.quote}"
                </p>
                
                <div className="mt-auto">
                  <div className="h-[1px] w-12 bg-accent-purple mb-6"></div>
                  <h4 className="text-white font-bold">{t.author}</h4>
                  <p className="text-white/50 text-sm mt-1">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
