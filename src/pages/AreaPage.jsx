import React, { useEffect } from 'react';
import { MapPin, ArrowRight, CheckCircle2, Building2, Sparkles, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';
import CTABand from '../components/shared/CTABand';
import FaqAccordion from '../components/shared/FaqAccordion';
import {
  ALL_SERVICES,
  SPECIALTY_SERVICES,
  getServiceCityPath,
  getSpecialtyPath,
  getAreaPath,
  getAreaCityPage,
  BRAND,
} from '../data/siteData';
import WhatsAppIcon from '../components/shared/WhatsAppIcon';

const CONTENT_LINK_CLASS =
  'font-bold text-primary underline underline-offset-2 hover:text-primary-hover transition-colors';

const DEFAULT_WHY_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Eco-Certified Products',
    text: 'We use fragrance-free, Green Seal-certified solutions that are fully safe for kids and pets in your home.',
  },
  {
    icon: Building2,
    title: 'Local Experts',
    text: 'Our technicians are highly trained and familiar with the unique architectural styles and materials found across Southern California.',
  },
  {
    icon: CheckCircle2,
    title: '100% Guaranteed',
    text: 'If a stain returns within 7 days of service, we will come back and re-treat the area completely free of charge.',
  },
];

const WHY_ICONS = [Sparkles, Building2, ShieldCheck];

function ContentSegments({ segments, onNavigate }) {
  if (!segments?.length) return null;

  return segments.map((segment, index) => (
    <React.Fragment key={index}>
      {segment.text}
      {segment.href && (
        <a
          href={segment.href}
          onClick={(event) => {
            if (segment.href.startsWith('http')) return;
            event.preventDefault();
            onNavigate(segment.href);
          }}
          className={CONTENT_LINK_CLASS}
        >
          {segment.linkText}
        </a>
      )}
      {segment.textAfter}
    </React.Fragment>
  ));
}

export default function AreaPage({ city, onNavigate, onOpenQuote }) {
  const page = city ? getAreaCityPage(city.slug) : null;

  useEffect(() => {
    if (!city) return;

    document.title =
      page?.title || `Professional Cleaning Services in ${city.name} | IQORA`;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      page?.description ||
      `IQORA provides top-rated carpet, upholstery, tile, and fine furnishing cleaning services in ${city.name}. Eco-certified products and local experts.`;

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = `https://iqoracleaningservices.com${getAreaPath(city.slug)}`;
  }, [city, page]);

  if (!city) return null;

  const whyCards =
    page?.whyCards?.map((card, index) => ({
      ...card,
      icon: WHY_ICONS[index] || CheckCircle2,
    })) || DEFAULT_WHY_CARDS;

  return (
    <div>
      <Hero
        badge={page?.heroBadge || 'Local Service Area'}
        title={page?.heroHeading || `Professional Cleaning Services in ${city.name}`}
        currentPage={city.name}
        subtitle={
          page?.heroIntro ||
          city.note ||
          `Providing expert carpet, upholstery, and tile cleaning for homes and businesses in ${city.name}.`
        }
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        crumbs={[
          { label: 'Areas We Serve', onClick: () => onNavigate('/areas-we-serve') },
          { label: city.name },
        ]}
        ctaMode="quote-whatsapp"
      />

      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="badge-tag mb-4">
              <MapPin size={14} />
              <span>{page?.servicesBadge || `Available in ${city.name}`}</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {page?.servicesHeading || `Our cleaning services in ${city.name}`}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {page?.servicesIntro ||
                'From everyday carpet care to restorative tile and delicate fabric cleaning, we bring our full suite of professional services to your neighborhood.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {ALL_SERVICES.map((s) => {
              const Icon = s.icon;
              const title = page?.serviceTitles?.[s.id] || s.name;
              const description =
                page?.serviceDescriptions?.[s.id] || s.tagline.replace(/\{city\}/g, city.name);
              return (
                <div
                  key={s.id}
                  className="group bg-white dark:bg-dark-card rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-light dark:bg-primary/15 flex items-center justify-center shrink-0">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-slate-900 dark:text-white">
                        {title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 flex-grow">
                    {description}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const isSpecialty = SPECIALTY_SERVICES.some((sp) => sp.id === s.id);
                      if (isSpecialty) {
                        onNavigate(getSpecialtyPath(s.id));
                      } else {
                        onNavigate(getServiceCityPath(s.id, city.slug));
                      }
                    }}
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
                  >
                    View details & pricing
                    <ArrowRight size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white dark:bg-dark-surface border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {page?.whyHeading || `Why ${city.name} chooses IQORA`}
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {whyCards.map((feature) => {
              const FIcon = feature.icon;
              return (
                <div key={feature.title} className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-4">
                    <FIcon size={26} className="text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xs leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {page?.localHeading && (
        <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 text-center">
              {page.localHeading}
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {page.localParagraphs.map((segments, index) => (
                <p key={index}>
                  <ContentSegments segments={segments} onNavigate={onNavigate} />
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {page?.faqs?.length > 0 && (
        <section className="py-16 lg:py-20 bg-white dark:bg-dark-surface border-y border-slate-100 dark:border-slate-800">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center space-y-3">
              <div className="badge-tag mx-auto">FAQ</div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                {page.faqHeading}
              </h2>
            </div>
            <FaqAccordion faqs={page.faqs} />
          </div>
        </section>
      )}

      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-6">
            <MapPin size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            {page?.servingHeading || `Proudly serving ${city.name}`}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
            {page?.servingSegments ? (
              <ContentSegments segments={page.servingSegments} onNavigate={onNavigate} />
            ) : (
              city.note ||
              `From residential neighborhoods to commercial districts, we offer flexible scheduling and tailored cleaning plans for all our clients in ${city.name}.`
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={onOpenQuote} className="btn-primary-tw">
              Get a Free Quote in {city.name}
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold text-sm rounded-xl transition-all duration-300"
              aria-label="Get a Quote on WhatsApp"
            >
              <WhatsAppIcon size={16} />
              <span>Get a Quote on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <CTABand onOpenQuote={onOpenQuote} />
    </div>
  );
}
