export type PageRoute = 'home' | 'about-services' | 'contact';

export type NavSectionTarget = 'home' | 'about' | 'services' | 'gallery' | 'testimonials' | 'contact';

export interface NavigateOptions {
  section?: string;
  service?: string;
  homePrefillMessage?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  detail: string;
}

export interface EnquirySubmission {
  id: string;
  submittedAt: string;
  source: 'home' | 'contact';
  name: string;
  phone: string;
  email: string;
  studentClass?: string;
  interestedService?: string;
  message: string;
}

export type LegalModalType = 'privacy' | 'terms' | null;
