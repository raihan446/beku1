import { Instagram, Phone } from 'lucide-react';
import { NAV_LINKS } from '../data/bekuData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#DCD3C4] bg-[#EFE8DA]/75 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-[#DCD3C4]">
          {/* Large subtle BEKU wordmark */}
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[0.08em] text-[#2B2520]/85 uppercase">
                Beku
              </span>
              <span className="font-kannada text-xl text-[#B85D3B]/75">
                ಬೇಕೂ
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#6E655D] mt-2">
              Cafe · Bakery · Bookstore
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className="text-sm text-[#2B2520]/80 hover:text-[#B85D3B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact & Social */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.instagram.com/beku.blr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCD3C4] bg-[#F7F3EB] px-4 py-2 text-xs font-medium text-[#2B2520] hover:border-[#B85D3B] hover:text-[#B85D3B] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@beku.blr</span>
            </a>
            <a
              href="tel:+919008798842"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCD3C4] bg-[#F7F3EB] px-4 py-2 text-xs font-medium text-[#2B2520] hover:border-[#B85D3B] hover:text-[#B85D3B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 90087 98842</span>
            </a>
          </div>
        </div>

        {/* Sign-off */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E655D]">
          <p className="font-serif italic text-base text-[#2B2520]">
            “Good food, great coffee, and a new story — JP Nagar, Bengaluru”
          </p>
          <p>© {new Date().getFullYear()} Beku — Cafe, Bakery &amp; Bookstore</p>
        </div>
      </div>
    </footer>
  );
}
