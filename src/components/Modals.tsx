import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/siteData';
import type { GalleryItem, LegalModalType } from '../types';
import { WhatsAppGlyph } from './Icons';
import { StudioImage } from './StudioImage';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-light-primary/75 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <StudioImage
            src={item.src}
            alt={item.alt}
            fallbackLabel={item.caption}
            className="w-full aspect-[4/3] object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-primary flex items-center justify-center hover:bg-paper-sage transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-gutter-lg flex flex-col gap-1.5">
          <h3 className="font-headline text-headline-md text-light-primary">{item.caption}</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">{item.detail}</p>
        </div>
      </div>
    </div>
  );
}

interface WhatsAppModalProps {
  open: boolean;
  onClose: () => void;
  onGoToContact: (message: string) => void;
}

export function WhatsAppModal({ open, onClose, onGoToContact }: WhatsAppModalProps) {
  const [message, setMessage] = useState(
    'Hello Lumen Learning Hub, I would like to ask about small-group tutoring availability for my child.'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleCopy() {
    navigator.clipboard?.writeText(
      `${message}\nPhone: ${STUDIO_CONTACT.phoneDisplay}`
    );
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-light-primary/65 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-whatsapp text-on-whatsapp px-gutter-lg py-gutter-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <WhatsAppGlyph size={22} />
            <div className="flex flex-col">
              <h3 id="whatsapp-modal-title" className="font-title text-title-md leading-tight">
                Lumen Learning Hub
              </h3>
              <span className="font-body text-body-sm text-on-whatsapp/90 tabular-nums">
                {STUDIO_CONTACT.phoneDisplay}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp quick message"
            className="w-9 h-9 rounded-full hover:bg-on-whatsapp/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="rounded-md bg-paper-sage border border-light-outline-variant p-3 font-body text-body-sm text-light-on-surface">
            Hi there! Share your child’s grade level and subject interest—our coordinator replies
            during studio hours ({STUDIO_CONTACT.hours}).
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Your message
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-4 py-2.5 font-label text-label-lg hover:bg-paper-sage transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToContact(message);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-4 py-2.5 font-label text-label-lg hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Send via Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-light-primary/65 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="legal-modal-title" className="font-headline text-headline-md text-light-primary">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-paper-sage transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 font-body text-body-sm text-light-on-surface-variant leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                Lumen Learning Hub collects only the parent and student contact details you submit
                through our enquiry forms so our coordinator can schedule a consultation and share
                programme availability.
              </p>
              <p>
                We never sell, rent, or share family contact information with third-party marketers.
                Enquiry submissions made on this website are stored locally in your browser during
                preview sessions and can be cleared at any time.
              </p>
              <p>
                For questions regarding family records or data removal, contact us at{' '}
                <a href={STUDIO_CONTACT.emailHref} className="text-light-primary underline">
                  {STUDIO_CONTACT.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Small-group sessions at Lumen Learning Hub are capped at six learners per mentor
                table. Tuition is billed monthly and includes all printed workbooks and bi-weekly
                family progress summaries.
              </p>
              <p>
                When school or family schedules shift, missed classes may be rescheduled into our
                weekly makeup slots or drop-in homework clinic with at least 24 hours’ notice.
              </p>
              <p>
                Trial consultations last 30 minutes and carry no obligation to enrol. Full term
                calendars are provided during onboarding at {STUDIO_CONTACT.addressShort}.
              </p>
            </>
          )}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-lg py-2.5 font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
