import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { NavigateOptions, NavSectionTarget, PageRoute } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentPage: PageRoute;
  activeHomeSection: NavSectionTarget;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

interface NavItem {
  id: string;
  label: string;
  page: PageRoute;
  section?: NavSectionTarget;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', page: 'home', section: 'home' },
  { id: 'about-services', label: 'About / Services', page: 'about-services' },
  { id: 'gallery', label: 'Gallery', page: 'home', section: 'gallery' },
  { id: 'testimonials', label: 'Testimonials', page: 'home', section: 'testimonials' },
  { id: 'contact', label: 'Contact', page: 'contact' },
];

export function Header({ currentPage, activeHomeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function isItemActive(item: NavItem): boolean {
    if (currentPage === 'about-services') {
      return item.id === 'about-services';
    }
    if (currentPage === 'contact') {
      return item.id === 'contact';
    }
    if (item.id === 'gallery') return activeHomeSection === 'gallery';
    if (item.id === 'testimonials') return activeHomeSection === 'testimonials';
    if (item.id === 'home') {
      return (
        activeHomeSection === 'home' ||
        activeHomeSection === 'about' ||
        activeHomeSection === 'services' ||
        activeHomeSection === 'contact'
      );
    }
    return false;
  }

  function handleItemClick(item: NavItem) {
    setMobileMenuOpen(false);
    onNavigate(item.page, item.section ? { section: item.section } : undefined);
  }

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate('home', { section: 'home' });
          }}
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm p-1 shrink-0 cursor-pointer"
        >
          <BrandMark variant="header" />
          <div className="flex flex-col text-left">
            <span className="font-headline text-title-lg text-light-primary leading-none whitespace-nowrap">
              Lumen
            </span>
            <span className="font-label text-[11px] font-bold tracking-[0.8px] uppercase text-light-secondary leading-tight whitespace-nowrap mt-0.5">
              Learning Hub
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1.5 shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleItemClick(item)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'text-light-primary bg-paper-sage'
                    : 'text-light-on-surface-variant hover:text-light-primary hover:bg-paper-sage'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-lg py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary transition-colors duration-150 hover:bg-paper-sage cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleItemClick(item)}
                  className={`text-left px-gutter-md py-3 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                    active
                      ? 'text-light-primary bg-paper-sage'
                      : 'text-light-on-surface hover:bg-paper-sage'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-lg py-3 font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
