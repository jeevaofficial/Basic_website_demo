import { useCallback, useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { GalleryLightbox, LegalModal, WhatsAppModal } from './components/Modals';
import { AboutServicesPage } from './pages/AboutServicesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import type {
  GalleryItem,
  LegalModalType,
  NavigateOptions,
  NavSectionTarget,
  PageRoute,
} from './types';

function parseRouteFromHash(): { page: PageRoute; section?: string; service?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') return { page: 'home', section: 'home' };

  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');
  const service = params.get('service') || undefined;
  const section = params.get('section') || undefined;

  if (pathPart === 'about-services') {
    return { page: 'about-services', section };
  }
  if (pathPart === 'contact') {
    return { page: 'contact', service };
  }
  if (
    pathPart === 'about' ||
    pathPart === 'services' ||
    pathPart === 'gallery' ||
    pathPart === 'testimonials'
  ) {
    return { page: 'home', section: pathPart };
  }
  return { page: 'home', section };
}

function buildHash(page: PageRoute, options?: NavigateOptions): string {
  if (page === 'home') {
    if (options?.section && options.section !== 'home') {
      return `#/${options.section}`;
    }
    return '#/';
  }
  if (page === 'about-services') {
    return options?.section ? `#/about-services?section=${encodeURIComponent(options.section)}` : '#/about-services';
  }
  if (options?.service) {
    return `#/contact?service=${encodeURIComponent(options.service)}`;
  }
  return '#/contact';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [activeHomeSection, setActiveHomeSection] = useState<NavSectionTarget>('home');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [homePrefillMessage, setHomePrefillMessage] = useState('');
  const [contactPrefillMessage, setContactPrefillMessage] = useState('');
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const scrollToTarget = useCallback((sectionId?: string) => {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (!sectionId || sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    });
  }, []);

  useEffect(() => {
    const initial = parseRouteFromHash();
    setCurrentPage(initial.page);
    setPreselectedService(initial.service);
    if (initial.page === 'home' && initial.section) {
      setActiveHomeSection(initial.section as NavSectionTarget);
      scrollToTarget(initial.section);
    }

    function handleHashChange() {
      const next = parseRouteFromHash();
      setCurrentPage(next.page);
      setPreselectedService(next.service);
      if (next.page === 'home') {
        if (next.section) setActiveHomeSection(next.section as NavSectionTarget);
        scrollToTarget(next.section);
      } else {
        scrollToTarget(next.section);
      }
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToTarget]);

  const handleNavigate = useCallback(
    (page: PageRoute, options?: NavigateOptions) => {
      setCurrentPage(page);
      if (page === 'contact') {
        setPreselectedService(options?.service);
      }
      if (options?.homePrefillMessage) {
        setHomePrefillMessage(options.homePrefillMessage);
      }
      if (page === 'home' && options?.section) {
        setActiveHomeSection(options.section as NavSectionTarget);
      }
      const nextHash = buildHash(page, options);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      scrollToTarget(options?.section);
    },
    [scrollToTarget]
  );

  const handleWhatsAppGoToContact = useCallback(
    (message: string) => {
      setContactPrefillMessage(message);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const clearHomePrefill = useCallback(() => setHomePrefillMessage(''), []);
  const clearContactPrefill = useCallback(() => setContactPrefillMessage(''), []);

  useEffect(() => {
    if (currentPage === 'home') {
      document.title = 'Lumen Learning Hub — Small-Group Tutoring & Studio';
    } else if (currentPage === 'about-services') {
      document.title = 'About & Services — Lumen Learning Hub';
    } else {
      document.title = 'Contact Us — Lumen Learning Hub';
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentPage={currentPage}
        activeHomeSection={activeHomeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            prefillMessage={homePrefillMessage}
            onClearPrefill={clearHomePrefill}
            onOpenGallery={setActiveGalleryItem}
            onSectionChange={setActiveHomeSection}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about-services' && (
          <AboutServicesPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            preselectedService={preselectedService}
            prefillMessage={contactPrefillMessage}
            onClearPrefill={clearContactPrefill}
            onOpenWhatsApp={() => setWhatsAppOpen(true)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenLegal={setLegalModal} />

      <FloatingWhatsApp onClick={() => setWhatsAppOpen(true)} />

      <GalleryLightbox item={activeGalleryItem} onClose={() => setActiveGalleryItem(null)} />
      <WhatsAppModal
        open={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        onGoToContact={handleWhatsAppGoToContact}
      />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
