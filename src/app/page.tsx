import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WebGLBackground } from "@/components/3d/WebGLBackground";
import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TrustedBy } from "@/components/home/TrustedBy";
import { LiveDemos } from "@/components/home/LiveDemos";
import { Process } from "@/components/home/Process";
import { Pricing } from "@/components/home/Pricing";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <WebGLBackground />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <TrustedBy />
        <ServicesPreview />
        <LiveDemos />
        <Process />
        <PortfolioPreview />
        <Pricing />
        <Testimonials />
        <ContactCTA />
      </div>
      
      <Footer />
    </main>
  );
}
