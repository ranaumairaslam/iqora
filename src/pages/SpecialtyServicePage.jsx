import React, { useEffect } from 'react';
import { MapPin, ArrowRight, CheckCircle2, BadgeCheck, Sparkles } from 'lucide-react';
import Hero from '../components/Hero';
import CTABand from '../components/shared/CTABand';
import FaqAccordion from '../components/shared/FaqAccordion';
import { SERVICES, CITIES, getParentCity, getServicePath, getServiceCityPath, getAreaPath, BRAND } from '../data/siteData';
import WhatsAppIcon from '../components/shared/WhatsAppIcon';

const fill = (text, city) => (text ? text.replace(/\{city\}/g, city) : text);

const CONTENT_LINK_CLASS =
  'font-bold text-primary underline underline-offset-2 hover:text-primary-hover transition-colors';

export default function SpecialtyServicePage({ service, onNavigate, onOpenQuote }) {
  const Icon = service.icon;
  const baseCity = getParentCity().name;
  const pageContent = ['area-rug-cleaning', 'curtain-cleaning', 'scotchgard-protection', 'leather-couch-cleaning', 'mattress-cleaning'].includes(service.id) ? service : null;

  useEffect(() => {
    if (!pageContent) return undefined;

    const previousTitle = document.title;
    let descriptionMeta = document.querySelector('meta[name="description"]');
    const addedDescriptionMeta = !descriptionMeta;

    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.name = 'description';
      document.head.appendChild(descriptionMeta);
    }

    const previousDescription = descriptionMeta.getAttribute('content');
    document.title = pageContent.title;
    descriptionMeta.setAttribute('content', pageContent.description);

    return () => {
      document.title = previousTitle;
      if (addedDescriptionMeta) {
        descriptionMeta.remove();
      } else if (previousDescription !== null) {
        descriptionMeta.setAttribute('content', previousDescription);
      }
    };
  }, [pageContent]);

  return (
    <div>
      <Hero
        badge={pageContent?.badge || service.badge}
        title={pageContent?.heroTitle || `${service.name} Services`}
        currentPage={service.name}
        subtitle={fill(service.tagline, baseCity)}
        image={service.image}
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        crumbs={[
          { label: 'Cleaning Services', onClick: () => onNavigate('/cleaning-services') },
          { label: service.name },
        ]}
      />

      {/* Chips */}
      <div className="bg-white dark:bg-dark-surface border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-center gap-2">
          {(pageContent?.chips || service.chips).map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-light dark:bg-primary/10 text-primary-hover dark:text-primary text-xs font-bold"
            >
              <BadgeCheck size={14} />
              {chip}
            </span>
          ))}
        </div>
      </div>

      {/* Intro */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg" data-reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="badge-tag mb-5">
              <Sparkles size={14} />
              <span>{pageContent?.introBadge || 'Specialty Service'}</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
              {pageContent?.introHeading || `Expert ${service.name.toLowerCase()} for ${baseCity} & every area we serve`}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {fill(service.intro, baseCity)}
            </p>
            {pageContent?.introSecondary && (
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-4">
                {pageContent.introSecondary}
              </p>
            )}
            {pageContent?.ownerNote && (
              <p className="text-sm text-slate-500 dark:text-slate-400 italic border-l-4 border-primary pl-4 py-1 mt-4">
                {pageContent.ownerNote}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button onClick={onOpenQuote} className="btn-primary-tw">
                <span>Get a Free Quote</span>
                <ArrowRight size={16} />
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
          <div className="relative">
            <img
              src={service.image}
              alt={pageContent?.imageAlt || service.name}
              className="rounded-2xl shadow-card w-full h-72 sm:h-96 object-cover"
            />
            <div className="absolute -bottom-5 -left-5 bg-white dark:bg-dark-card rounded-xl shadow-card px-5 py-4 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary-light dark:bg-primary/15 flex items-center justify-center">
                  <Icon size={22} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wide">Starting at</p>
                  <p className="font-heading font-extrabold text-slate-900 dark:text-white">{service.priceSummary}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-20 bg-white dark:bg-dark-surface" data-reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="badge-tag mb-4">{pageContent?.benefitsBadge || 'Why It Matters'}</div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
              {pageContent?.benefitsHeading || `What’s included in every ${service.name.toLowerCase()} job`}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(pageContent?.benefits || service.benefits).map((b) => (
              <div
                key={b.title}
                className="bg-slate-50 dark:bg-dark-card rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-4">
                  <CheckCircle2 size={22} className="text-primary" />
                </div>
                <h3 className="font-heading font-bold text-slate-900 dark:text-white mb-2">{b.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {pageContent && (
        <>
          <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg" data-reveal>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="badge-tag mb-4">{pageContent.processBadge}</div>
                <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {pageContent.processHeading}
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {pageContent.process.map((step, index) => (
                  <div key={step.title} className="relative bg-white dark:bg-dark-card rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-primary text-slate-950 font-heading font-extrabold text-lg flex items-center justify-center mb-4">
                      {index + 1}
                    </div>
                    <h3 className="font-heading font-bold text-slate-900 dark:text-white mb-2 text-sm">{step.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {pageContent.resultsHeading && (
            <section className="py-16 lg:py-20 bg-white dark:bg-dark-surface" data-reveal>
              <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="badge-tag mb-4">{pageContent.resultsBadge}</div>
                <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                  {pageContent.resultsHeading}
                </h2>
                {pageContent.resultsParagraphs.map((paragraph) => (
                  <p key={paragraph} className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Pricing */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg" data-reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="badge-tag mb-4">{pageContent?.pricingBadge || 'Transparent Pricing'}</div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {pageContent?.pricingHeading || `${service.name} pricing`}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {pageContent ? (
                <>
                  {pageContent.pricingIntro}{' '}
                  <a href={pageContent.pricingLinkHref} onClick={(event) => { event.preventDefault(); onNavigate(pageContent.pricingLinkHref); }} className="underline">
                    {pageContent.pricingLinkText}
                  </a>
                  {pageContent.pricingOutro}
                </>
              ) : (
                <>
                  Typical ranges below. For delicate, oversized, or heavily soiled pieces we confirm the exact price after
                  a quick inspection — always before any work begins.
                </>
              )}
            </p>
            <ul className="space-y-2.5 mb-8">
              {(pageContent?.pricingChecklist || ['Firm price before we start', 'No hidden fees or hourly upsells', 'Free on-site estimates']).map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <CheckCircle2 size={17} className="text-primary shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
            <button onClick={onOpenQuote} className="btn-primary-tw">
              <span>Request My Exact Price</span>
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="bg-white dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-card">
            <div className="bg-secondary px-6 py-4 flex items-center justify-between">
              <span className="font-heading font-bold text-white text-sm">{service.name}</span>
              <span className="text-primary font-heading font-extrabold text-sm">{service.priceSummary}</span>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {(pageContent?.pricingRows || service.pricingRows).map((row) => (
                <li key={row.item} className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm">
                  <span className="min-w-0 flex-1 text-slate-600 dark:text-slate-300 leading-snug">{row.item}</span>
                  <span className="font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.price}</span>
                </li>
              ))}
            </ul>
            {pageContent?.pricingNote && (
              <p className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pageContent.pricingNote}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="py-16 lg:py-20 bg-white dark:bg-dark-surface" data-reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="badge-tag mb-4">{pageContent?.areasBadge || 'Areas We Serve'}</div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {pageContent?.areasHeading || `${service.name} available across all ${CITIES.length} areas we serve`}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {pageContent ? (
                <>
                  {pageContent.areasDescription}{' '}
                  <a href={pageContent.areasLinkHref} onClick={(event) => { event.preventDefault(); onNavigate(pageContent.areasLinkHref); }} className="underline">
                    {pageContent.areasLinkText}
                  </a>
                  {pageContent.areasOutro}
                </>
              ) : (
                <>
                  {baseCity} is our home base, and we serve the entire area. Our most in-demand services — carpet,
                  upholstery, and tile &amp; grout cleaning — are available in every area below:
                </>
              )}
            </p>
          </div>

          {pageContent && pageContent.showCityCards !== false ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-7xl mx-auto" data-reveal-stagger>
              {pageContent.cityOrder.map((slug) => CITIES.find((city) => city.slug === slug)).map((city) => (
                <button
                  key={city.slug}
                  onClick={() => onNavigate(getAreaPath(city.slug))}
                  className="group bg-slate-50 dark:bg-dark-card rounded-xl p-5 text-center border border-slate-100 dark:border-slate-800 hover:border-primary hover:shadow-card transition-all duration-300"
                >
                  <MapPin size={18} className="mx-auto mb-2 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block">{city.name}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{pageContent.cityCardLabel || service.name.toLowerCase()}</span>
                </button>
              ))}
            </div>
          ) : pageContent ? null : (
          <div className="space-y-8 max-w-4xl mx-auto">
            {SERVICES.map((main) => {
              const MainIcon = main.icon;
              return (
                <div key={main.id} className="bg-slate-50 dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
                  <button
                    onClick={() => onNavigate(getServicePath(main.id))}
                    className="flex items-center gap-2.5 font-heading font-bold text-slate-900 dark:text-white hover:text-primary transition-colors mb-4"
                  >
                    <MainIcon size={18} className="text-primary" />
                    {main.name} by City
                    <ArrowRight size={15} className="text-primary" />
                  </button>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5" data-reveal-stagger>
                    {CITIES.map((c) => (
                      <button
                        key={c.slug}
                        onClick={() => onNavigate(getServiceCityPath(main.id, c.slug))}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white dark:bg-dark-bg border border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-all duration-300"
                      >
                        <MapPin size={12} className="text-primary shrink-0" />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          )}
        </div>
      </section>

      {pageContent && (
        <section className="py-16 lg:py-20 bg-white dark:bg-dark-surface" data-reveal>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {pageContent.relatedHeading}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {pageContent.relatedSegments.map((segment, index) => (
                <React.Fragment key={index}>
                  {segment.text}
                  {segment.href && (
                    <a href={segment.href} onClick={(event) => { event.preventDefault(); onNavigate(segment.href); }} className={CONTENT_LINK_CLASS}>
                      {segment.linkText}
                    </a>
                  )}
                  {segment.textAfter}
                </React.Fragment>
              ))}
            </p>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-dark-bg" data-reveal>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="badge-tag mb-4">{pageContent?.faqBadge || 'Common Questions'}</div>
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
              {pageContent?.faqHeading || `${service.name} FAQs`}
            </h2>
            {pageContent && (
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mt-4">
                {pageContent.faqIntro}{' '}
                <a href={pageContent.faqLinkHref} onClick={(event) => { event.preventDefault(); onNavigate(pageContent.faqLinkHref); }} className={CONTENT_LINK_CLASS}>
                  {pageContent.faqLinkText}
                </a>
                {pageContent.faqOutro}
              </p>
            )}
          </div>
          <FaqAccordion faqs={pageContent?.faqs || service.faqs} />
        </div>
      </section>

      <CTABand
        onOpenQuote={onOpenQuote}
        title={pageContent?.ctaTitle || `Book ${service.name.toLowerCase()} with IQORA`}
        text={pageContent ? (
          <>
            {pageContent.ctaIntro}{' '}
            <a href={pageContent.ctaLinkHref} onClick={(event) => { event.preventDefault(); onNavigate(pageContent.ctaLinkHref); }} className={CONTENT_LINK_CLASS}>
              {pageContent.ctaLinkText}
            </a>
            {pageContent.ctaOutro}
          </>
        ) : `Free on-site estimates in ${baseCity} and every area we serve. Most customers are scheduled within the same week.`}
        buttonLabel={pageContent?.ctaButton}
        trustBadgeTexts={pageContent?.ctaTrustBadges}
      />
    </div>
  );
}
