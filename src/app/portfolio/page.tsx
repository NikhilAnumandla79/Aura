"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { MatterportViewer } from "@/components/portfolio/MatterportViewer";
import { Play } from "lucide-react";

const allProjects = [
  { id: 1, title: "Zaha Hadid Architecture", category: "Commercial", location: "Dubai, UAE", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=oCipEh8jqPy" },
  { id: 2, title: "Minimalist Villa", category: "Residential", location: "Bali, Indonesia", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=JrwZQyG4b8a" },
  { id: 3, title: "Modern Art Museum", category: "Public Space", location: "New York, USA", img: "https://images.unsplash.com/photo-1518998053401-878c735c084e?q=80&w=1000&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=RQyVXZC2JEM" },
  { id: 4, title: "Tech Campus HQ", category: "Corporate", location: "San Francisco, USA", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=X5pEa8Hw4oF" },
  { id: 5, title: "Luxury Resort Spa", category: "Hospitality", location: "Maldives", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=Vz8sZEDZ6Yv" },
  { id: 6, title: "Flagship Retail Store", category: "Retail", location: "Tokyo, Japan", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=L4w9wPZ6R7u" },
  { id: 7, title: "Boutique Hotel", category: "Hospitality", location: "Paris, France", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=B2R5xW6Lq2k" },
  { id: 8, title: "Automotive Showroom", category: "Commercial", location: "Munich, Germany", img: "https://images.unsplash.com/photo-1563720225384-9d0b679f2250?q=80&w=2670&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=FmYjH3mZG7i" },
  { id: 9, title: "Historic Cathedral", category: "Public Space", location: "London, UK", img: "https://images.unsplash.com/photo-1548625361-ec6042db0f88?q=80&w=2670&auto=format&fit=crop", url: "https://my.matterport.com/show/?m=KqH2N7eG8dF" },
];

const categories = ["All", "Commercial", "Residential", "Hospitality", "Retail", "Public Space"];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState({ title: "", url: "" });

  const filteredProjects = activeCategory === "All" 
    ? allProjects 
    : allProjects.filter(p => p.category === activeCategory);

  const openViewer = (title: string, url: string) => {
    setSelectedProject({ title, url });
    setViewerOpen(true);
  };

  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20 relative border-b border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-cyan/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Portfolio</span></h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">Explore our extensive library of immersive 3D digital twins created for visionary clients worldwide.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.4)]" 
                    : "glass text-white/70 hover:text-white hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <AnimatedSection key={project.id} delay={0.1 * (index % 3)}>
                <div 
                  className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
                  onClick={() => openViewer(project.title, project.url)}
                >
                  {/* Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.img})` }}
                  />
                  
                  {/* Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex justify-end">
                      <span className="px-3 py-1 rounded-full bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Play Button - Center */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-20 h-20 rounded-full glass flex items-center justify-center transition-all duration-500 scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 shadow-[0_0_30px_rgba(14,165,233,0.3)]">
                        <Play className="w-8 h-8 text-white ml-2" />
                      </div>
                    </div>

                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-accent-cyan font-semibold text-sm tracking-widest uppercase mb-2">
                        {project.location}
                      </p>
                      <h3 className="text-2xl font-bold text-white group-hover:text-glow transition-all">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <MatterportViewer 
        isOpen={viewerOpen} 
        onClose={() => setViewerOpen(false)} 
        title={selectedProject.title} 
        url={selectedProject.url}
      />
    </main>
  );
}
