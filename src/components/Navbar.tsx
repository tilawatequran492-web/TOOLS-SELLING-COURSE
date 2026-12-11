import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_LOGO, getWhatsAppUrl } from '../data/courseData';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'instructors', label: 'Instructors', href: '#instructors' },
  { id: 'training-program', label: 'Training Program', href: '#training-program' },
  { id: 'free-bonuses', label: 'Free Bonuses', href: '#free-bonuses' },
  { id: 'management-website', label: 'Management Website', href: '#management-website' },
  { id: 'weekly-reports', label: 'Weekly Reports', href: '#weekly-reports' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0d1838]/95 border-b border-blue-500/25 shadow-[0_12px_36px_rgba(2,6,23,0.85)]'
          : 'bg-[#0d1838]/82 border-b border-blue-500/15'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <img
            src={BRAND_LOGO}
            alt="Tool Selling Master Logo"
            referrerPolicy="no-referrer"
            className="h-10 w-10 shrink-0 rounded-full object-cover border border-cyan-400/40 shadow-[0_0_14px_rgba(59,130,246,0.45)]"
          />
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
            TOOL SELLING MASTER
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                  isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-opacity duration-200 ${
                    isActive
                      ? 'opacity-100 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]'
                      : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Primary Glowing CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-primary rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0"
          >
            ENROLL / CONTACT US
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/30 bg-[#152857] text-slate-200 hover:border-cyan-400/60 hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-blue-400/25 bg-[#0d1838] px-4 py-4 shadow-2xl">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap truncate ${
                    isActive
                      ? 'bg-blue-600/25 text-cyan-300 border border-cyan-400/40'
                      : 'bg-[#152857]/80 text-slate-200 border border-blue-500/15 hover:border-blue-400/40 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
