import React, { useEffect } from 'react';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import Hero from '../components/Hero';
import CTABand from '../components/shared/CTABand';
import FaqAccordion from '../components/shared/FaqAccordion';
import { SERVICES, BRAND, AREAS_WE_SERVE_PAGE, getServiceCityPath } from '../data/siteData';
import areaSchema from '../data/areasPageSchema.json?raw';

const SERVICE_BUTTON_LABELS = {
  'carpet-cleaning': 'Carpet Cleaning',
  'upholstery-cleaning': 'Upholstery Cleaning',
  'tile-and-grout-cleaning': 'Tile & Grout Cleaning',
};

export default function AreasWeServePage({ onNavigate, onOpenQuote }) {
  const page = AREAS_WE_SERVE_PAGE;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = page.title;
    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.setAttribute('name', 'description');
      document.head.appendChild(descriptionMeta);
    }
    const previousDescription = descriptionMeta.getAttribute('content');
    descriptionMeta.setAttribute('content', page.description);
    return () => {
      document.title = previousTitle;
      if (previousDescription != null) {
        descriptionMeta.setAttribute('content', previousDescription);
      }
    };
  }, [page.title, page.description]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: areaSchema }} />
      <Hero
        badge={page.heroBadge}
        title={page.heroHeading}
        currentPage="Areas We Serve"
        subtitle={page.heroIntro}
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        crumbs={[{ label: 'Areas We Serve' }]}
        ctaMode="quote-whatsapp"
      />

      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="badge-tag mb-4">{page.citiesBadge}</div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {page.citiesHeading}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{page.citiesIntro}</p>
          </div>

          <div className="space-y-12">
            {page.regions.map((region) => (
              <div key={region.label}>
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  {region.label}
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  {region.cities.map((city) => (
                    <div
                      key={city.slug}
                      id={`city-${city.slug}`}
                      className="bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-6 sm:p-8 scroll-mt-32"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-primary-light dark:bg-primary/15 flex items-center justify-center shrink-0">
                            <MapPin size={22} className="text-primary" />
                          </div>
                          <div>
                            <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                              {city.name}
                            </h3>
                            {city.badge && (
                              <span className="text-[11px] font-bold text-primary uppercase tracking-wide">
                                {city.badge}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                        {city.description}
                      </p>

                      <div className="flex flex-wrap gap-2.5">
                        {SERVICES.map((service) => {
                          const Icon = service.icon;
                          const servicePath = getServiceCityPath(service.id, city.slug);
                          const labelPrefix = SERVICE_BUTTON_LABELS[service.id] || service.name;
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => onNavigate(servicePath)}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary hover:text-primary transition-all duration-300"
                            >
                              <Icon size={14} className="text-primary" />
                              {`${labelPrefix} in ${city.name}`}
                              <ArrowRight size={13} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white dark:bg-dark-surface border-y border-slate-100 dark:border-slate-800" data-reveal>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-3">
            {page.coverageHeading}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            {page.coverageIntro}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={BRAND.phoneHref} className="btn-primary-tw w-full sm:w-auto">
              <Phone size={16} />
              <span>{BRAND.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg" data-reveal>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center space-y-3">
            <div className="badge-tag mx-auto">FAQ</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
              Service Area FAQs
            </h2>
          </div>
          <FaqAccordion faqs={page.faqs} />
        </div>
      </section>

      <CTABand
        onOpenQuote={onOpenQuote}
        title={page.ctaTitle}
        text={page.ctaIntro}
        buttonLabel="Get My Free Quote"
        trustBadgeTexts={page.ctaTrustBadges}
        actionsMode="quote-whatsapp-call"
      />
    </div>
  );
}
