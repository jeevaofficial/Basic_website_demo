import { STUDIO_CONTACT, TUITION_PROGRAMMES } from '../data/siteData';
import type { LegalModalType, NavigateOptions, PageRoute } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary pt-section-sm pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          {/* Brand & Short Description */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('home', { section: 'home' })}
              className="flex items-center gap-3 self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary rounded-sm"
            >
              <BrandMark variant="footer" />
              <span className="font-headline text-title-lg text-light-on-primary">
                Lumen Learning Hub
              </span>
            </button>
            <p className="font-body text-body-sm text-light-on-primary/85 max-w-sm">
              Small-group tutoring in primary, secondary, and exam preparation—helping local
              students build steady confidence every week.
            </p>
            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                aria-label="Instagram"
                onClick={() => onNavigate('contact')}
                className="w-9 h-9 rounded-full border border-light-on-primary/30 flex items-center justify-center text-light-on-primary hover:bg-light-on-primary/10 transition-colors cursor-pointer"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Facebook"
                onClick={() => onNavigate('contact')}
                className="w-9 h-9 rounded-full border border-light-on-primary/30 flex items-center justify-center text-light-on-primary hover:bg-light-on-primary/10 transition-colors cursor-pointer"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="LinkedIn"
                onClick={() => onNavigate('contact')}
                className="w-9 h-9 rounded-full border border-light-on-primary/30 flex items-center justify-center text-light-on-primary hover:bg-light-on-primary/10 transition-colors cursor-pointer"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-light-on-primary/75">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { section: 'home' })}
                  className="font-body text-body-sm text-light-on-primary hover:underline cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about-services')}
                  className="font-body text-body-sm text-light-on-primary hover:underline cursor-pointer"
                >
                  About / Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { section: 'gallery' })}
                  className="font-body text-body-sm text-light-on-primary hover:underline cursor-pointer"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { section: 'testimonials' })}
                  className="font-body text-body-sm text-light-on-primary hover:underline cursor-pointer"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="font-body text-body-sm text-light-on-primary hover:underline cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-light-on-primary/75">
              Services
            </h3>
            <ul className="flex flex-col gap-2">
              {TUITION_PROGRAMMES.map((programme) => (
                <li key={programme.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('about-services', { section: 'services-list' })}
                    className="font-body text-body-sm text-light-on-primary hover:underline text-left cursor-pointer"
                  >
                    {programme.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-light-on-primary/75">
              Contact
            </h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary/90">
              <li className="tabular-nums">
                <a href={STUDIO_CONTACT.phoneHref} className="hover:underline">
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={STUDIO_CONTACT.emailHref} className="hover:underline">
                  {STUDIO_CONTACT.email}
                </a>
              </li>
              <li>{STUDIO_CONTACT.addressFooter}</li>
              <li className="tabular-nums">{STUDIO_CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-light-on-primary/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-body text-body-sm text-light-on-primary/80">
            © 2027 Lumen Learning Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-gutter-md font-body text-body-sm text-light-on-primary/80">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-light-on-primary hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-light-on-primary hover:underline cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
