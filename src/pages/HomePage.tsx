import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Star,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  HOME_ADVANTAGES,
  HOME_PROGRAMS,
  STUDIO_CONTACT,
  STUDIO_IMAGES,
  TESTIMONIALS,
} from '../data/siteData';
import type { EnquirySubmission, GalleryItem, NavigateOptions, NavSectionTarget, PageRoute } from '../types';
import { saveEnquirySubmission } from '../utils/enquiries';
import { AdvantageIcon, ProgramIcon } from '../components/Icons';
import { MapCard } from '../components/MapCard';
import { StudioImage } from '../components/StudioImage';

interface HomePageProps {
  prefillMessage: string;
  onClearPrefill: () => void;
  onOpenGallery: (item: GalleryItem) => void;
  onSectionChange: (section: NavSectionTarget) => void;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

interface HomeFormErrors {
  name?: boolean;
  phone?: boolean;
  email?: boolean;
  message?: boolean;
}

export function HomePage({
  prefillMessage,
  onClearPrefill,
  onOpenGallery,
  onSectionChange,
  onNavigate,
}: HomePageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<HomeFormErrors>({});
  const [submitted, setSubmitted] = useState<EnquirySubmission | null>(null);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      onClearPrefill();
    }
  }, [prefillMessage, onClearPrefill]);

  useEffect(() => {
    const ids: NavSectionTarget[] = [
      'home',
      'about',
      'services',
      'gallery',
      'testimonials',
      'contact',
    ];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onSectionChange(entry.target.id as NavSectionTarget);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onSectionChange]);

  function scrollToSection(id: NavSectionTarget) {
    onSectionChange(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleServiceLearnMore(serviceName: string) {
    if (!message.trim()) {
      setMessage(
        `Hi, I would like to learn more about ${serviceName} and available trial times.`
      );
    }
    scrollToSection('contact');
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: HomeFormErrors = {
      name: name.trim().length < 2,
      phone: phone.replace(/\D/g, '').length < 7,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      message: message.trim().length < 5,
    };

    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);

    if (hasError) {
      setSubmitted(null);
      return;
    }

    const record = saveEnquirySubmission({
      source: 'home',
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setSubmitted(record);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  }

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="home"
        className="scroll-mt-20 bg-gradient-to-br from-paper-sage via-light-surface to-paper-warm py-section-sm lg:py-section-lg border-b border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-1.5">
              <BadgeCheck className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-light-secondary">
                Trusted by 240+ local families
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
              Thoughtful tutoring built for lasting confidence
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Lumen Learning Hub helps students ages 9–17 master mathematics, coding, and visual
              design in calm, mentor-led groups of six or fewer.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-xl py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-xl py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-paper-sage cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Explore Services</span>
              </button>
            </div>
          </div>

          {/* Right Professional Business Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-md">
              <StudioImage
                src={STUDIO_IMAGES.heroStudio}
                alt="Tutor guiding two students at a sunlit oak study table inside Lumen Learning Hub"
                fallbackLabel="Lumen Learning Hub Studio"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="scroll-mt-20 bg-light-surface-container-lowest py-section-sm lg:py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Company Image */}
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm">
              <StudioImage
                src={STUDIO_IMAGES.aboutTeam}
                alt="Lead educators standing beside wooden bookshelves in the Lumen studio"
                fallbackLabel="Lumen Lead Educators"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* About Content & Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-secondary">
                About Our Studio
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Nine years of patient, structured mentorship
              </h2>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Founded by two former classroom teachers in 2018, Lumen replaces crowded lecture halls
              with quiet tables, clear weekly milestones, and encouragement tailored to how each
              student thinks.
            </p>

            {/* Experience / Quality / Satisfaction Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md py-2">
              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  9+ Years
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Local teaching experience
                </span>
              </div>
              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  6 Max
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Students per mentor table
                </span>
              </div>
              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  98%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Parent satisfaction rating
                </span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('about-services')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-3 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-paper-sage cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="scroll-mt-20 bg-paper-sage py-section-sm lg:py-section-lg border-y border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Our Programs
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Focused courses designed around real understanding
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every program includes diagnostic onboarding, printed workbooks, and bi-weekly
              progress notes for parents.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {HOME_PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="group h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-md bg-paper-sage flex items-center justify-center text-light-primary shrink-0">
                      <ProgramIcon icon={program.icon} />
                    </div>
                    <div>
                      <h3 className="font-title text-title-lg text-light-primary leading-snug">
                        {program.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {program.subtitle}
                      </p>
                    </div>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {program.description}
                  </p>
                </div>
                <footer className="pt-3 border-t border-light-surface-container">
                  <button
                    type="button"
                    onClick={() => handleServiceLearnMore(program.title)}
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="scroll-mt-20 bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Why Choose Us
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Built around clarity, care, and steady results
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {HOME_ADVANTAGES.map((item) => (
              <article
                key={item.id}
                className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
              >
                <div className="w-11 h-11 rounded-md bg-paper-sage flex items-center justify-center text-light-primary shrink-0">
                  <AdvantageIcon icon={item.icon} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS GALLERY SECTION */}
      <section
        id="gallery"
        className="scroll-mt-20 bg-paper-warm py-section-sm lg:py-section-lg border-y border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Inside The Studio
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              A calm space built for focused work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {GALLERY_ITEMS.map((item) => (
              <figure key={item.id} className="group flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenGallery(item)}
                  aria-label={`Inspect ${item.caption}`}
                  className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <StudioImage
                    src={item.src}
                    alt={item.alt}
                    fallbackLabel={item.caption}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </button>
                <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS SECTION */}
      <section id="testimonials" className="scroll-mt-20 bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Parent &amp; Student Reviews
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              What families say about learning here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((testimonial) => (
              <article
                key={testimonial.id}
                className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div
                    className="flex items-center gap-1 text-warning"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: testimonial.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-warning text-warning"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {testimonial.quote}
                  </p>
                </div>
                <footer className="pt-3 border-t border-light-surface-container">
                  <p className="font-title text-title-md text-light-primary">{testimonial.name}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {testimonial.role}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="scroll-mt-20 bg-paper-sage py-section-sm lg:py-section-lg border-t border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Get In Touch
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Book a free 30-minute trial session
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Send us an enquiry and our lead tutor will reply within one business day with
              available group times.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                {submitted && (
                  <div
                    role="status"
                    className="rounded-md border border-success bg-success/10 p-gutter-md flex items-start gap-3 text-success"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-title-md">Enquiry received</span>
                      <span className="font-body text-body-sm">
                        Thank you, {submitted.name}! Our studio coordinator will contact you within
                        one business day (ref. <span className="tabular-nums">{submitted.id}</span>).
                      </span>
                    </div>
                  </div>
                )}

                {/* Name Input */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Full name</span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                    }}
                    placeholder="e.g. Priya Nair"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                      errors.name ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                  {errors.name && (
                    <span
                      id="name-error"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please enter your full name.
                    </span>
                  )}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {/* Phone Input */}
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Phone number
                    </span>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                      }}
                      placeholder="+1 (503) 555-0142"
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                        errors.phone ? 'border-light-error' : 'border-light-outline-variant'
                      }`}
                    />
                    {errors.phone && (
                      <span
                        id="phone-error"
                        role="alert"
                        className="font-body text-body-sm text-light-error"
                      >
                        Please enter a valid phone number.
                      </span>
                    )}
                  </label>

                  {/* Email Input */}
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Email address
                    </span>
                    <div className="relative flex items-center">
                      <Mail
                        className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
                        }}
                        placeholder="you@domain.com"
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full rounded-md border bg-light-surface-container-lowest pl-10 pr-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                          errors.email ? 'border-light-error' : 'border-light-outline-variant'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <span
                        id="email-error"
                        role="alert"
                        className="font-body text-body-sm text-light-error"
                      >
                        Please enter a valid email address.
                      </span>
                    )}
                  </label>
                </div>

                {/* Message Textarea */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Message</span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: false }));
                    }}
                    placeholder="Tell us the student's grade level, subject interest, or preferred days..."
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                      errors.message ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                  {errors.message && (
                    <span
                      id="message-error"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please include a brief message about what you are looking for.
                    </span>
                  )}
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-xl py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                  >
                    <span>Submit Enquiry</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>

            {/* Business Contact Details & Google Maps Card */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-md text-light-primary">
                  Studio Details
                </h3>

                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm uppercase text-light-secondary">
                        Phone
                      </span>
                      <a
                        href={STUDIO_CONTACT.phoneHref}
                        className="font-body text-body-md text-light-on-surface hover:text-light-primary tabular-nums"
                      >
                        {STUDIO_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm uppercase text-light-secondary">
                        Email
                      </span>
                      <a
                        href={STUDIO_CONTACT.emailHref}
                        className="font-body text-body-md text-light-on-surface hover:text-light-primary"
                      >
                        {STUDIO_CONTACT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm uppercase text-light-secondary">
                        Address
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        {STUDIO_CONTACT.addressFull}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm uppercase text-light-secondary">
                        Hours
                      </span>
                      <span className="font-body text-body-md text-light-on-surface tabular-nums">
                        {STUDIO_CONTACT.hours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <MapCard variant="compact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
