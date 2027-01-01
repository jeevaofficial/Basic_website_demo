import { ArrowRight } from 'lucide-react';
import { ABOUT_ADVANTAGES, STUDIO_IMAGES, TUITION_PROGRAMMES } from '../data/siteData';
import type { NavigateOptions, PageRoute } from '../types';
import { AdvantageIcon, ProgramIcon } from '../components/Icons';
import { StudioImage } from '../components/StudioImage';

interface AboutServicesPageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

export function AboutServicesPage({ onNavigate }: AboutServicesPageProps) {
  return (
    <>
      {/* DETAILED BUSINESS INTRODUCTION (ABOUT) */}
      <section
        id="about-intro"
        className="scroll-mt-20 bg-gradient-to-br from-paper-warm via-light-surface to-paper-sage py-section-sm lg:py-section-lg border-b border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-md">
              <StudioImage
                src={STUDIO_IMAGES.aboutTeam}
                alt="Lumen Learning Hub founders standing beside oak bookshelves in the sunlit studio"
                fallbackLabel="Lumen Learning Hub Founders"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-secondary">
                About Lumen Learning Hub
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                Patient, structured mentorship built around every learner
              </h1>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Founded in 2018 by two veteran classroom educators, Lumen Learning Hub was created as
              a calm alternative to overcrowded tuition halls. Every table seats at most six
              students so mentors can spot misconceptions early and guide independent
              problem-solving.
            </p>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              From primary literacy and visual mathematics to secondary STEM, exam readiness, and
              executive-function coaching, we pair printed diagnostic workbooks with bi-weekly
              family progress notes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-1">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-1 shadow-sm">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  2018
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Serving Portland families
                </span>
              </div>
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-1 shadow-sm">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  6 Max
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Students per mentor table
                </span>
              </div>
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-1 shadow-sm">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  98%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Parent satisfaction rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services-list"
        className="scroll-mt-20 bg-paper-sage py-section-sm lg:py-section-lg border-b border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Our Tuition Programmes
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Helping Students Learn With Confidence
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Structured, small-group programmes tailored to each student&apos;s grade level,
              learning pace, and academic goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {TUITION_PROGRAMMES.map((programme) => (
              <article
                key={programme.id}
                className="group h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-md bg-paper-sage flex items-center justify-center text-light-primary shrink-0">
                      <ProgramIcon icon={programme.icon} />
                    </div>
                    <div>
                      <h3 className="font-title text-title-lg text-light-primary leading-snug">
                        {programme.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {programme.subtitle}
                      </p>
                    </div>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {programme.description}
                  </p>
                </div>
                <footer className="pt-3 border-t border-light-surface-container">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', { service: programme.contactServiceName })
                    }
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
      <section className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              The Lumen Difference
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Why Families Choose Lumen
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {ABOUT_ADVANTAGES.map((item) => (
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

          {/* CTA BANNER */}
          <div className="rounded-xl bg-gradient-to-r from-paper-sage via-paper-warm to-paper-sage border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg shadow-sm">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-sm uppercase text-light-secondary">
                Free Diagnostic &amp; Study Plan
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Give Your Child the Confidence to Shine
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Meet with our lead educator for a relaxed 30-minute assessment and discover the right
                small-group fit.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-xl py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
