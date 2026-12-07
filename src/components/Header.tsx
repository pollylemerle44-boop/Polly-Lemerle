import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#home', label: 'Home', cursor: 'TOP' },
  { href: '#projects', label: 'Projects', cursor: 'WORK' },
  { href: '#about', label: 'About', cursor: 'BIO' },
  { href: '#experience', label: 'Experience', cursor: 'CV' },
  { href: '#contact', label: 'Contact', cursor: 'MAIL' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    setActiveId(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-primary-container/95 backdrop-blur-sm border-b border-light-on-primary/15 text-light-on-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="font-display text-[28px] leading-[30px] uppercase tracking-wide text-light-on-primary hover:text-light-on-primary-container transition-colors whitespace-nowrap shrink-0"
        >
          Polly Lemerle
        </a>

        {/* Floating Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-light-on-primary/30 bg-light-primary/60 px-2 py-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                data-cursor={item.cursor}
                onClick={() => handleLinkClick(item.href)}
                className={`rounded-full px-4 py-1.5 font-label text-xs tracking-wider uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-light-surface/20 text-light-on-primary'
                    : 'text-light-on-primary hover:bg-light-surface hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline font-label text-xs tracking-wider uppercase text-light-on-primary/80 whitespace-nowrap shrink-0">
            Paris / 2025—2026
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-on-primary/35 text-light-on-primary hover:bg-light-surface hover:text-light-on-surface transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-light-primary text-light-on-primary border-t border-light-on-primary/20 px-6 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`font-display text-[28px] leading-[30px] uppercase py-1.5 transition-colors hover:text-light-on-primary-container ${
                  idx < NAV_ITEMS.length - 1 ? 'border-b border-light-on-primary/15' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
