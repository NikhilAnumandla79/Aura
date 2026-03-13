"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Send, Sparkles } from "lucide-react";

function ContactForm() {
  const searchParams = useSearchParams();
  const [selectedService, setSelectedService] = useState("Other");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const serviceParam = searchParams.get("service");
    
    // Check if the parameter matches one of our expected options
    const validOptions = [
      "Matterport Digital Twins", 
      "360° Virtual Tours", 
      "Real Estate Scanning",
      "Hotel Virtual Tours",
      "Retail Store Tours",
      "Drone Capture",
      "Other"
    ];
    
    if (serviceParam && validOptions.includes(serviceParam)) {
      setSelectedService(serviceParam);
    }
  }, [searchParams]);

  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-white/60 text-sm font-medium pl-2">First Name</label>
          <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all placeholder:text-white/20" placeholder="John" />
        </div>
        <div className="space-y-2">
          <label className="text-white/60 text-sm font-medium pl-2">Last Name</label>
          <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all placeholder:text-white/20" placeholder="Doe" />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-white/60 text-sm font-medium pl-2">Service Interest</label>
        {isMounted ? (
          <select 
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all appearance-none"
          >
            <option className="bg-black" value="Matterport Digital Twins">Matterport Digital Twins</option>
            <option className="bg-black" value="360° Virtual Tours">360° Virtual Tours</option>
            <option className="bg-black" value="Real Estate Scanning">Real Estate Scanning</option>
            <option className="bg-black" value="Hotel Virtual Tours">Hotel Virtual Tours</option>
            <option className="bg-black" value="Retail Store Tours">Retail Store Tours</option>
            <option className="bg-black" value="Drone Capture">Drone Capture</option>
            <option className="bg-black" value="Other">Other</option>
          </select>
        ) : (
          <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all appearance-none">
            <option className="bg-black">Loading...</option>
          </select>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-white/60 text-sm font-medium pl-2">Project Details</label>
        <textarea 
          rows={4} 
          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all placeholder:text-white/20 resize-none" 
          placeholder="Tell us about the space you want to capture..."
        />
      </div>

      <button type="button" className="w-full group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple px-8 font-medium text-white transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(14,165,233,0.4)]">
        <span className="mr-2 text-lg font-bold">Request Quote</span>
        <Send className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </button>
    </form>
  );
}

export function ContactCTA() {
  return (
    <section className="py-32 bg-black relative overflow-hidden" id="contact">
      {/* Dynamic abstract background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-purple/20 via-black to-black opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/20 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <AnimatedSection>
          <div className="glass-dark border border-white/10 rounded-[3rem] p-8 md:p-16 lg:p-24 overflow-hidden relative">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
              {/* Text Side */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-neon mb-8">
                  <Sparkles className="w-4 h-4 text-accent-cyan" />
                  <span className="text-xs font-semibold tracking-widest uppercase text-white/90">Let's Create</span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                  Ready to digitize <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">your space?</span>
                </h2>
                <p className="text-white/60 text-lg mb-12 max-w-md">
                  Contact our reality capture team today to discuss your project requirements and receive a customized quote.
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-semibold mb-1 text-lg">Email Us</h4>
                    <p className="text-accent-cyan">hello@auraspatial.com</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1 text-lg">Call Us</h4>
                    <p className="text-white/60">+1 (800) 123-4567</p>
                  </div>
                </div>
              </div>

              {/* Form Side */}
              <div className="bg-white/5 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <Suspense fallback={<div className="text-white/60 text-center py-10">Loading form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
