import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import OptionWheel from './OptionWheel';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  activeSection: string;
  hideWheel?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, hideWheel = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Credentials', href: '#credentials' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  const navItems = navLinks.map((l) => l.name);
  const activeIndex = navLinks.findIndex((l) => l.name.toLowerCase() === activeSection);
  const selectedIndex = activeIndex >= 0 ? activeIndex : 0;

  const handleWheelChange = (index: number) => {
    const targetLink = navLinks[index];
    if (targetLink) {
      if (targetLink.href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(targetLink.href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-transparent py-4 pointer-events-none">
        <div className="w-full px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between">
            {/* Left balance spacer */}
            <div className="w-24 hidden md:block" />

            {/* Upper-Middle OptionWheel Navigation */}
            <nav
              aria-label="Section navigation"
              aria-hidden={hideWheel || undefined}
              className={`hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none transition-opacity duration-300 ${
                hideWheel ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
              }`}
              style={{ width: '260px', height: '56px' }}
            >
              <OptionWheel
                items={navItems}
                selected={selectedIndex}
                onChange={handleWheelChange}
                textColor="#71717a"
                activeColor="#ffffff"
                side="center"
                fontSize={1.25}
                spacing={1.35}
                curve={0}
                tilt={0}
                blur={2}
                fade={0.45}
                smoothing={260}
                inset={0}
                loop={false}
                draggable
              />
            </nav>

            {/* Right Action: Resume (visible only on Home section) */}
            <div className="flex items-center gap-3 ml-auto pointer-events-auto">
              <a
                href="/resume.pdf"
                download="Saisriram_S_Software_Engineer_Resume.pdf"
                aria-hidden={activeSection !== 'home' || undefined}
                tabIndex={activeSection === 'home' ? 0 : -1}
                className={`resume-uiverse-btn type1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 transition-opacity duration-300 ${
                  activeSection === 'home'
                    ? 'opacity-100 pointer-events-auto'
                    : 'opacity-0 pointer-events-none'
                }`}
              >
                <span className="btn-txt">Resume</span>
              </a>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-black/90 border border-white/15 text-zinc-200 hover:text-white md:hidden cursor-pointer"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pointer-events-auto bg-[#050507]/95 border-b border-white/15 px-4 pt-3 pb-6 mt-3 space-y-3">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
};
