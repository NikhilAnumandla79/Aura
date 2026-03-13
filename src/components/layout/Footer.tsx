import Link from "next/link";
import { Hexagon, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black pt-20 pb-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 justify-items-center md:justify-items-start md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-cyan to-accent-purple p-[1px]">
                <div className="absolute inset-0 bg-black rounded-lg"></div>
                <Hexagon className="w-4 h-4 text-white relative z-10" />
              </div>
              <span className="text-xl font-bold tracking-widest uppercase">Aura</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-[250px]">
              Elevating spatial reality. We build immersive 360° virtual tours for visionary brands.
            </p>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-semibold mb-6 tracking-wider text-sm uppercase">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-semibold mb-6 tracking-wider text-sm uppercase">Services</h4>
            <ul className="space-y-4">
              {['Matterport Tours', 'Real Estate', 'Retail Spaces', 'Drone Capture'].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-white/60 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-semibold mb-6 tracking-wider text-sm uppercase">Connect</h4>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Aura Spatial Technology. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
