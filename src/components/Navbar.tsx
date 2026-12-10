import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/bekuData';
import { BEKU_EASE } from './MotionPrimitives';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F7F3EB]/85 backdrop-blur-md border-b border-[#DCD3C4]/80 py-3 shadow-[0_8px_30px_rgba(43,37,32,0.04)]'
          : 'bg-[#F7F3EB]/60 backdrop-blur-sm py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#top');
          }}
          className="group flex flex-col leading-none focus:outline-none"
          aria-label="Beku Home"
        >
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.06em] text-[#2B2520] group-hover:text-[#B85D3B] transition-colors duration-300">
              Beku
            </span>
            <span className="font-kannada text-xs text-[#B85D3B]/70 hidden sm:inline">
              ಬೇಕೂ
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#6E655D] mt-0.5">
            Cafe · Bakery · Bookstore
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative text-sm font-medium text-[#2B2520]/85 hover:text-[#B85D3B] transition-colors duration-300 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#B85D3B] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('#reserve')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#B85D3B] text-[#F7F3EB] px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wide border border-[#B85D3B] hover:bg-[#2B2520] hover:border-[#2B2520] transition-all duration-300 shadow-sm cursor-pointer"
          >
            Reserve a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCD3C4] bg-[#EFE8DA]/70 text-[#2B2520] hover:border-[#B85D3B] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: BEKU_EASE }}
            className="lg:hidden overflow-hidden bg-[#F7F3EB]/98 backdrop-blur-lg border-b border-[#DCD3C4]"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-serif text-2xl text-[#2B2520] hover:text-[#B85D3B] transition-colors py-1 border-b border-[#DCD3C4]/50"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('#reserve')}
                className="mt-2 w-full rounded-full bg-[#B85D3B] text-[#F7F3EB] py-3 text-sm font-medium tracking-wide hover:bg-[#2B2520] transition-colors cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
