"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import Link from "next/link";
import { 
  Box, 
  Orbit, 
  Home, 
  Building2, 
  Store, 
  Plane,
  ArrowRight
} from "lucide-react";

const services = [
  {
    id: "matterport",
    icon: Box,
    title: "Matterport Digital Twins",
    subtitle: "The Gold Standard",
    description: "We create hyper-realistic 3D digital twins using Matterport Pro3 LiDAR technology. This isn't just a 360 photo; it's a fully measurable, interactive, and immersive replica of your physical space.",
    features: ["Millimeter accurate LiDAR scanning", "Dollhouse view generation", "Floor plan extraction", "BIM file generation"],
    color: "from-accent-cyan to-blue-600",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "virtual-tours",
    icon: Orbit,
    title: "360° Virtual Tours",
    subtitle: "Web & Mobile Ready",
    description: "Custom-built 360 virtual tours optimized for speed and accessibility across all devices. We add interactive hotspots, embedded videos, and bespoke UI to match your brand.",
    features: ["Custom UI/UX", "Multimedia hotspots", "Analytics tracking", "WebVR compatibility"],
    color: "from-purple-500 to-indigo-600",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "real-estate",
    icon: Home,
    title: "Real Estate Scanning",
    subtitle: "Sell Faster",
    description: "Give prospective buyers the ability to walk through properties from anywhere in the world. Listings with 3D tours receive significantly more engagement and qualify leads before the first showing.",
    features: ["Virtual staging options", "Automated property sites", "High-res 2D exports", "Zillow 3D Home integration"],
    color: "from-blue-400 to-cyan-300",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "hotels",
    icon: Building2,
    title: "Hotel Virtual Tours",
    subtitle: "Increase Bookings",
    description: "Showcase your amenities, suites, and event spaces with unprecedented detail. Let event planners and guests experience the luxury of your property before they book.",
    features: ["Event space planning tools", "Direct booking links", "Google Street View publishing", "Amenity highlights"],
    color: "from-pink-500 to-rose-400",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "retail",
    icon: Store,
    title: "Retail Store Tours",
    subtitle: "Virtual Commerce",
    description: "Transform your physical flagship into a global virtual storefront. We integrate seamlessly with Shopify and other e-commerce platforms to allow users to shop directly within the 3D space.",
    features: ["E-commerce integration", "Product tagging", "Virtual showrooms", "Seasonal updates"],
    color: "from-emerald-400 to-teal-500",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "drone",
    icon: Plane,
    title: "Drone Capture",
    subtitle: "Aerial Perspectives",
    description: "Elevate your digital twin with cinematic 4K drone videography and 3D photogrammetry of your property's exterior. We blend aerial capture seamlessly with interior scans.",
    features: ["4K aerial video", "Exterior 3D photogrammetry", "Site context scanning", "Roof inspections"],
    color: "from-amber-400 to-orange-500",
    image: "https://images.unsplash.com/photo-1508614589041-895b6009ed03?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-purple/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-cyan/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Spatial Technology <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Services</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              We provide end-to-end reality capture solutions. From the initial scan to the final deployed digital twin, we handle everything with precision and artistry.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col gap-32">
            {services.map((service, index) => (
              <AnimatedSection key={service.id} delay={0.1}>
                <div className={`flex flex-col md:flex-row gap-12 lg:gap-24 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Visual Side */}
                  <div className="w-full md:w-1/2 relative">
                    <div className="aspect-square max-w-[500px] mx-auto relative group">
                      {/* Glow Behind */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 blur-[100px] rounded-full group-hover:opacity-40 transition-opacity duration-700`} />
                      
                      {/* Glass Container */}
                      <div className="absolute inset-4 glass-dark rounded-[3rem] border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-white/30 transition-colors duration-500 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                        {/* Background Image */}
                        <div 
                          className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"
                          style={{ backgroundImage: `url(${service.image})` }}
                        />
                        
                        {/* Gradients & Overlay */}
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black/0 via-black/40 to-black/80" />
                        
                        {/* Icon Container */}
                        <div className="relative z-10 p-6 rounded-3xl glass backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-500">
                          <service.icon className={`w-16 h-16 md:w-20 md:h-20 text-transparent bg-clip-text bg-gradient-to-br ${service.color} drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]`} />
                        </div>
                        
                        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 mix-blend-overlay`} />
                      </div>
                    </div>
                  </div>

                  {/* Text Side */}
                  <div className="w-full md:w-1/2">
                    <span className="text-accent-cyan font-bold tracking-widest uppercase text-sm mb-4 block">
                      {service.subtitle}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                      {service.title}
                    </h2>
                    <p className="text-white/60 text-lg leading-relaxed mb-10">
                      {service.description}
                    </p>
                    
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-white/80">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${service.color}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link 
                      href={`/services?service=${encodeURIComponent(service.title)}#contact`}
                      className="group flex items-center gap-2 max-w-max text-white hover:text-accent-cyan transition-colors"
                    >
                      <span className="font-semibold uppercase tracking-wider text-sm">Request This Service</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="pt-20">
        <ContactCTA />
      </div>

      <Footer />
    </main>
  );
}
