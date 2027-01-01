import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  INTERESTED_SERVICE_OPTIONS,
  STUDIO_CONTACT,
  STUDENT_CLASS_OPTIONS,
} from '../data/siteData';
import type { EnquirySubmission } from '../types';
import { saveEnquirySubmission } from '../utils/enquiries';
import { WhatsAppGlyph } from '../components/Icons';
import { MapCard } from '../components/MapCard';

interface ContactPageProps {
  preselectedService?: string;
  prefillMessage?: string;
  onClearPrefill?: () => void;
  onOpenWhatsApp: () => void;
}

interface ContactFormErrors {
  parentName?: boolean;
  phone?: boolean;
  email?: boolean;
  studentClass?: boolean;
  interestedService?: boolean;
  message?: boolean;
}

export function ContactPage({
  preselectedService,
  prefillMessage,
  onClearPrefill,
  onOpenWhatsApp,
}: ContactPageProps) {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [interestedService, setInterestedService] = useState(preselectedService || '');
  const [message, setMessage] = useState(prefillMessage || '');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<EnquirySubmission | null>(null);

  useEffect(() => {
    if (preselectedService) {
      const matched = INTERESTED_SERVICE_OPTIONS.find((opt) => opt === preselectedService);
      if (matched) {
        setInterestedService(matched);
      }
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      onClearPrefill?.();
    }
  }, [prefillMessage, onClearPrefill]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ContactFormErrors = {
      parentName: parentName.trim().length < 2,
      phone: phone.replace(/\D/g, '').length < 7,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      studentClass: studentClass.trim() === '',
      interestedService: interestedService.trim() === '',
      message: message.trim().length < 5,
    };

    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setSubmitted(null);
      return;
    }

    const record = saveEnquirySubmission({
      source: 'contact',
      name: parentName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      studentClass: studentClass.trim(),
      interestedService: interestedService.trim(),
      message: message.trim(),
    });
    setSubmitted(record);
    setParentName('');
    setPhone('');
    setEmail('');
    setStudentClass('');
    setInterestedService('');
    setMessage('');
    setErrors({});
  }

  return (
    <section className="bg-paper-sage py-section-sm lg:py-section-lg border-b border-light-outline-variant/60">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-sm uppercase text-light-secondary">
            Admissions &amp; Enquiries
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
            Let&apos;s Start Your Child&apos;s Learning Journey
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Share your child&apos;s grade level and goals below, and our studio coordinator will
            reply within one business day to schedule a free consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
            <form
              id="enquiry-form"
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-gutter-md"
            >
              {submitted && (
                <div
                  role="status"
                  className="rounded-md border border-success bg-success/10 p-gutter-md flex items-start gap-3 text-success"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md">Enquiry sent</span>
                    <span className="font-body text-body-sm">
                      Thank you, {submitted.name}! Our coordinator will contact you within one
                      business day regarding {submitted.interestedService} (ref.{' '}
                      <span className="tabular-nums">{submitted.id}</span>).
                    </span>
                  </div>
                </div>
              )}

              {/* Parent Name */}
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">Parent Name</span>
                <input
                  id="parent-name"
                  name="parentName"
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => {
                    setParentName(e.target.value);
                    if (errors.parentName) setErrors((prev) => ({ ...prev, parentName: false }));
                  }}
                  placeholder="e.g. Priya Nair"
                  aria-invalid={errors.parentName ? 'true' : undefined}
                  aria-describedby={errors.parentName ? 'parent-name-error' : undefined}
                  className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                    errors.parentName ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                />
                {errors.parentName && (
                  <span
                    id="parent-name-error"
                    role="alert"
                    className="font-body text-body-sm text-light-error"
                  >
                    Please enter the parent or guardian name.
                  </span>
                )}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {/* Phone Number */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Phone Number
                  </span>
                  <input
                    id="phone-number"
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
                    aria-describedby={errors.phone ? 'phone-number-error' : undefined}
                    className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                      errors.phone ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                  {errors.phone && (
                    <span
                      id="phone-number-error"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please enter a valid phone number.
                    </span>
                  )}
                </label>

                {/* Email Address */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Email Address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="email-address"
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
                      aria-describedby={errors.email ? 'email-address-error' : undefined}
                      className={`w-full rounded-md border bg-light-surface-container-lowest pl-10 pr-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                        errors.email ? 'border-light-error' : 'border-light-outline-variant'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span
                      id="email-address-error"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please enter a valid email address.
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {/* Student Class */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Student Class
                  </span>
                  <select
                    id="student-class"
                    name="studentClass"
                    required
                    value={studentClass}
                    onChange={(e) => {
                      setStudentClass(e.target.value);
                      if (errors.studentClass)
                        setErrors((prev) => ({ ...prev, studentClass: false }));
                    }}
                    aria-invalid={errors.studentClass ? 'true' : undefined}
                    aria-describedby={errors.studentClass ? 'student-class-error' : undefined}
                    className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                      errors.studentClass ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  >
                    <option value="">Select grade level</option>
                    {STUDENT_CLASS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.studentClass && (
                    <span
                      id="student-class-error"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please select the student&apos;s class.
                    </span>
                  )}
                </label>

                {/* Interested Service */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Interested Service
                  </span>
                  <select
                    id="interested-service"
                    name="interestedService"
                    required
                    value={interestedService}
                    onChange={(e) => {
                      setInterestedService(e.target.value);
                      if (errors.interestedService)
                        setErrors((prev) => ({ ...prev, interestedService: false }));
                    }}
                    aria-invalid={errors.interestedService ? 'true' : undefined}
                    aria-describedby={
                      errors.interestedService ? 'interested-service-error' : undefined
                    }
                    className={`w-full rounded-md border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ${
                      errors.interestedService
                        ? 'border-light-error'
                        : 'border-light-outline-variant'
                    }`}
                  >
                    <option value="">Select a programme</option>
                    {INTERESTED_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.interestedService && (
                    <span
                      id="interested-service-error"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please choose an interested service.
                    </span>
                  )}
                </label>
              </div>

              {/* Message */}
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
                  placeholder="Share subjects of interest, preferred weekday/weekend times, or any learning goals..."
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
                    Please include a short message.
                  </span>
                )}
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-xl py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  <span>Send Enquiry</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          {/* Contact Info + Map Card */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Contact Information Card */}
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-primary">
                Contact Information
              </h2>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase text-light-secondary">
                      Phone Number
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
                      Email Address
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
                      Business Address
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
                      Working Hours
                    </span>
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      {STUDIO_CONTACT.hours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-light-surface-container">
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-gutter-lg py-3 font-label text-label-lg whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
                >
                  <WhatsAppGlyph size={20} />
                  <span>Message on WhatsApp</span>
                </button>
              </div>
            </div>

            <MapCard variant="detailed" />
          </div>
        </div>
      </div>
    </section>
  );
}
