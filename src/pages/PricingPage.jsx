import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import WhatsAppIcon from '../components/shared/WhatsAppIcon';
import { BASE_URL } from '../config';
import aboutPageSchema from '../data/aboutPageSchema.json';

const PAGE_TITLE = 'Carpet & Upholstery Cleaning Prices in Los Angeles | IQORA';
const PAGE_DESCRIPTION = "See IQORA's real prices: carpet cleaning $40 per room, upholstery $29 per seat, plus rugs, mattresses, leather, and curtains. Confirmed before any work starts.";
const PRICING_URL = `${BASE_URL}/cleaning-services-pricing/`;
const WHATSAPP_HREF = 'https://wa.me/13239168039?text=Hello%20IQORA%20Cleaning%20Services%2C%20I%20would%20like%20to%20get%20a%20cleaning%20quote.';
const PHONE = '+1 (323) 916-8039';
const PHONE_HREF = 'tel:+13239168039';

const mainServices = [
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    priceSummary: '$40 per room',
    href: 'https://iqoracleaningservices.com/carpet-cleaning-services-in-los-angeles/',
    linkText: 'Carpet Cleaning Details',
    rows: [
      { item: 'Per room (any size)', price: '$40' },
      { item: 'Minimum visit (covers up to 3 rooms)', price: '$120' },
      { item: 'Hallway', price: '$30–$40' },
      { item: 'Stairs', price: '$5 per step' },
      { item: 'Pet urine enzyme treatment', price: '$36 per room' },
      { item: 'Carpet protector (optional)', price: '$27 per room' },
    ],
  },
  {
    id: 'upholstery-cleaning',
    name: 'Upholstery Cleaning',
    priceSummary: '$29 per seat',
    href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-los-angeles/',
    linkText: 'Upholstery Cleaning Details',
    rows: [
      { item: 'Sofa', price: '$29 per seat' },
      { item: 'Loveseat', price: '$149' },
      { item: 'U-shaped sectional', price: '$200' },
      { item: 'Recliner (booked alone)', price: '$120' },
      { item: 'Recliner (with any other service)', price: '$80 each' },
      { item: 'Ottoman', price: '$30' },
      { item: 'Dining chair', price: '$25 each' },
      { item: 'Fabric protector (optional)', price: '$30 per seat' },
    ],
  },
  {
    id: 'tile-and-grout-cleaning',
    name: 'Tile & Grout Cleaning',
    priceSummary: '$5 per sq ft',
    href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-los-angeles/',
    linkText: 'Tile & Grout Cleaning Details',
    rows: [
      { item: 'Floor tile & grout cleaning', price: '$5 per sq ft' },
      { item: 'Grout sealing (clear)', price: '$0.90 per sq ft' },
      { item: 'Grout color sealing', price: '$1.55 per sq ft' },
      { item: 'Shower tile & grout', price: '$225 per shower' },
      { item: 'Natural stone / travertine', price: '$5 per sq ft' },
    ],
  },
];

const specialtyServices = [
  {
    id: 'area-rug-cleaning',
    name: 'Area Rug Cleaning',
    href: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
    linkText: 'Area Rug Cleaning Details',
    rows: [
      { item: 'Medium rug (5×8 ft)', price: '$100' },
      { item: 'Large rug (8×10 ft)', price: '$120' },
      { item: 'Any rug added to carpet or couch cleaning', price: '$60' },
      { item: 'Silk & fine rugs', price: '$5.85 per sq ft' },
    ],
  },
  {
    id: 'mattress-cleaning',
    name: 'Mattress Cleaning',
    href: 'https://iqoracleaningservices.com/mattress-cleaning-services/',
    linkText: 'Mattress Cleaning Details',
    rows: [
      { item: 'Single / Twin', price: '$89' },
      { item: 'Full', price: '$95' },
      { item: 'Queen', price: '$99' },
      { item: 'King', price: '$119' },
      { item: 'California King', price: '$119' },
    ],
  },
  {
    id: 'leather-couch-cleaning',
    name: 'Leather Couch Cleaning',
    href: 'https://iqoracleaningservices.com/leather-couch-cleaning-services/',
    linkText: 'Leather Couch Cleaning Details',
    rows: [
      { item: 'Leather couch', price: '$40 per seat' },
      { item: 'Leather loveseat (2 seats)', price: '$80' },
      { item: 'Leather armchair or recliner (1 seat)', price: '$40' },
    ],
  },
  {
    id: 'scotchgard-protection',
    name: 'Scotchgard Protection',
    href: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
    linkText: 'Scotchgard Protection Details',
    rows: [
      { item: 'Fabric sofa protection', price: '$30 per seat' },
      { item: 'Carpet protection', price: '$27 per room' },
      { item: 'Area rug protection', price: '$1.80 per sq ft' },
    ],
  },
  {
    id: 'curtain-cleaning',
    name: 'Curtain Cleaning',
    href: 'https://iqoracleaningservices.com/curtain-cleaning-services/',
    linkText: 'Curtain Cleaning Details',
    rows: [
      { item: 'Small curtains', price: '$80 per window' },
      { item: 'Standard or large curtains', price: '$120 per window' },
      { item: 'Lined or blackout curtains', price: '$135 per window' },
      { item: 'Pleated & delicate drapery', price: '$155 per window' },
    ],
  },
];

const priceExamples = [
  {
    title: 'Two-Bedroom Apartment: $150–$160',
    text: 'Two bedrooms and a living room are three rooms, which falls within the $120 minimum. Adding the hallway at $30 to $40 brings the total to $150–$160, one of the most common bookings for renters before a move-out inspection.',
  },
  {
    title: 'Three-Bedroom House With Stairs: $255–$265',
    text: 'Three bedrooms plus a living room come to four rooms at $40 each, or $160. A hallway adds $30 to $40, and a standard 13-step staircase adds $65 at $5 per step, for a total of $255–$265.',
  },
  {
    title: 'Pet Home Refresh: $279',
    text: 'Carpet in three rooms costs $120. Enzyme treatment for pet urine in two of those rooms adds $72 at $36 per room, and cleaning the three-seat sofa the pets sleep on adds $87, for a total of $279.',
  },
  {
    title: 'Sofa Cleaning With Protection: $177',
    text: 'A three-seat fabric sofa costs $87 to clean at $29 per seat. Adding Scotchgard protection at $30 per seat costs another $90, bringing the total to $177 for a sofa that’s both clean and better prepared for future spills.',
  },
  {
    title: 'Living Area Bundle: $347',
    text: 'Carpet in three rooms costs $120. Add a three-seat sofa for $87, a 5×8 area rug at the bundled rate of $60, and a recliner at the bundled rate of $80, and the full visit comes to $347. Booked separately, the rug and recliner alone would cost $220 instead of $140.',
  },
  {
    title: 'Bedroom Allergy Refresh: $219',
    text: 'Cleaning carpet in up to three bedrooms costs $120, and a queen mattress adds $99, for a total of $219. Doing both in the same visit clears dust mites and allergens from the two surfaces people spend the most time on at night.',
  },
];

const priceFactors = [
  {
    title: 'Room Count and Bundles',
    text: 'Carpet is priced per room with a $120 minimum, so more rooms in one visit lower your average cost. Rugs and recliners also cost less when added to another service.',
  },
  {
    title: 'Item Size and Type',
    text: 'Sofas are priced per seat, mattresses by size, curtains per window, and leather separately from fabric, because each needs a different amount of work and different products.',
  },
  {
    title: 'Pet Urine Treatment',
    text: 'Pet urine gets an enzyme treatment at $36 per room that breaks down the source of the odor. It’s only added to rooms that need it, and we confirm it with you first.',
  },
  {
    title: 'Optional Add-Ons',
    text: 'Scotchgard protection and grout sealing are only added when you ask for them, and they’re priced upfront like everything else.',
  },
];

const faqs = [
  {
    question: 'Is there a minimum charge for carpet cleaning?',
    answer: 'Yes. Every carpet cleaning visit has a $120 minimum. Because rooms are $40 each, that minimum covers up to three rooms, so cleaning one, two, or three rooms all costs $120. From the fourth room on, each additional room simply adds $40 to your total.',
  },
  {
    question: 'How much does it cost to clean two rooms of carpet?',
    answer: 'Two rooms cost $120, which is our minimum visit charge. That same $120 also covers a third room, so if you’re on the fence about a bedroom or living room, adding it costs nothing extra. It’s often worth including a hallway, which runs $30 to $40.',
  },
  {
    question: 'How much do stairs and hallways cost?',
    answer: 'Stairs are $5 per step, so a standard staircase of 13 steps costs $65. Hallways are $30 to $40 depending on their size and length. Both are added to your room total, and your full price is confirmed before we start, so you’ll know the exact number upfront.',
  },
  {
    question: 'How is sofa and sectional cleaning priced?',
    answer: 'Fabric sofas are priced at $29 per seat, so a three-seat sofa costs $87. U-shaped sectionals are a flat $200, ottomans are $30, and dining chairs are $25 each. Recliners are $120 when booked alone or $80 each when added to any other service.',
  },
  {
    question: 'Why does leather cost more than fabric?',
    answer: 'Leather is $40 per seat compared with $29 for fabric because it needs its own leather-safe products and a slower, more careful process to avoid drying or damaging the surface. Both types can be cleaned in the same visit, with one confirmed total for everything.',
  },
  {
    question: 'How do bundle discounts work?',
    answer: 'Some items cost less when you add them to another service. An area rug drops to $60 when added to carpet or couch cleaning, and recliners drop from $120 to $80. Rooms are $40 each once you pass the $120 minimum, so booking everything together saves the most.',
  },
  {
    question: 'How much does Scotchgard protection cost?',
    answer: 'Scotchgard fabric protection is $30 per seat. A three-seat sofa costs $90 to protect, or $177 total when combined with its $87 cleaning. It works best applied right after a professional cleaning, when the fibers are clean and ready to hold the treatment.',
  },
  {
    question: 'How much does mattress cleaning cost?',
    answer: 'Mattress cleaning is $89 for a single, $95 for a full, $99 for a queen, and $119 for a king or California king. The cleaning happens right in your bedroom, so there’s nothing to transport, and it pairs well with bedroom carpet cleaning for allergies.',
  },
  {
    question: 'How do I get an exact price?',
    answer: 'Tell us what needs cleaning by phone, WhatsApp, or our quote form, and we’ll give you a price based on the rates on this page. We confirm that total again before any work begins, so the price you agree to at the start is the price you pay at the end.',
  },
  {
    question: 'Are there any hidden fees?',
    answer: 'No. The prices on this page are the prices we charge, with no surprise add-ons and no travel fees in any of our 20 cities. Optional extras like Scotchgard are only added if you ask for them, and if anything would change your price, we tell you before we start.',
  },
];

function makePricingOffer(row, serviceId, index) {
  const amounts = row.price.match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
  const unit = row.price.match(/\bper\s+([a-z ]+?)(?:\s*\/|$)/i)?.[1]?.trim();
  const offer = {
    '@type': 'Offer',
    '@id': `${PRICING_URL}#offer-${serviceId}-${index + 1}`,
    name: row.item,
  };

  if (amounts.length === 1 && unit) {
    offer.priceSpecification = {
      '@type': 'UnitPriceSpecification',
      price: amounts[0],
      priceCurrency: 'USD',
      unitText: unit,
    };
  } else if (amounts.length === 2) {
    offer.priceSpecification = {
      '@type': unit ? 'UnitPriceSpecification' : 'PriceSpecification',
      minPrice: amounts[0],
      maxPrice: amounts[1],
      priceCurrency: 'USD',
      ...(unit ? { unitText: unit } : {}),
    };
  } else if (amounts.length === 1) {
    offer.price = amounts[0];
    offer.priceCurrency = 'USD';
  } else {
    offer.description = row.price;
  }

  return offer;
}

const allServices = [...mainServices, ...specialtyServices];
const aboutSchemaGraph = aboutPageSchema['@graph'];
const businessEntity = aboutSchemaGraph.find(
  (entity) => Array.isArray(entity['@type']) && entity['@type'].includes('LocalBusiness')
);
const websiteEntity = aboutSchemaGraph.find((entity) => entity['@type'] === 'WebSite');
const priceCatalog = {
  '@type': 'OfferCatalog',
  '@id': `${PRICING_URL}#offer-catalog`,
  name: 'IQORA Cleaning Services Pricing',
  itemListElement: allServices.map((service, serviceIndex) => ({
    '@type': 'ListItem',
    position: serviceIndex + 1,
    item: {
      '@type': 'Service',
      '@id': `${service.href.replace(/\/?$/, '/')}#service`,
      name: service.name,
      serviceType: service.name,
      url: service.href,
      provider: { '@id': businessEntity['@id'] },
      offers: service.rows.map((row, index) => makePricingOffer(row, service.id, index)),
    },
  })),
};

const pricingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PRICING_URL}#webpage`,
      url: PRICING_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: { '@id': websiteEntity['@id'] },
      about: { '@id': businessEntity['@id'] },
      breadcrumb: { '@id': `${PRICING_URL}#breadcrumb` },
      mainEntity: { '@id': priceCatalog['@id'] },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PRICING_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Pricing', item: PRICING_URL },
      ],
    },
    {
      ...businessEntity,
      hasOfferCatalog: { '@id': priceCatalog['@id'] },
    },
    websiteEntity,
    priceCatalog,
    {
      '@type': 'FAQPage',
      '@id': `${PRICING_URL}#faq`,
      isPartOf: { '@id': `${PRICING_URL}#webpage` },
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

function SectionBadge({ children }) {
  return (
    <div className="badge-tag mb-4">
      <Sparkles size={14} />
      <span>{children}</span>
    </div>
  );
}

function PricingRows({ rows }) {
  return (
    <ul className="flex-grow divide-y divide-slate-100 dark:divide-slate-800">
      {rows.map((row) => (
        <li
          key={row.item}
          className="flex min-h-[44px] items-center justify-between gap-3 px-5 py-2.5 text-sm"
        >
          <span className="min-w-0 flex-1 leading-snug text-slate-600 dark:text-slate-300">
            {row.item}
          </span>
          <span className="shrink-0 whitespace-nowrap text-right font-extrabold text-slate-900 dark:text-white">
            {row.price}
          </span>
        </li>
      ))}
    </ul>
  );
}

function DetailsLink({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-3"
    >
      {children}
      <ArrowRight size={16} />
    </a>
  );
}

function WhatsAppLink({ className = '' }) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-green-500 ${className}`}
    >
      <WhatsAppIcon size={17} />
      <span>Get a Quote on WhatsApp</span>
    </a>
  );
}

export default function PricingPage({ onNavigate, onOpenQuote }) {
  useEffect(() => {
    document.title = PAGE_TITLE;
    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.setAttribute('name', 'description');
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.setAttribute('content', PAGE_DESCRIPTION);
  }, []);

  const navigateFromBreadcrumb = (event, path) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }} />

      <section className="relative overflow-hidden bg-navy py-20 text-center text-white lg:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1920&auto=format&fit=crop')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/85 to-navy/95" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8">
          <SectionBadge>Transparent pricing</SectionBadge>
          <h1 className="mb-4 max-w-4xl text-3xl font-heading font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Carpet &amp; Upholstery Cleaning Prices
          </h1>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Real prices for every IQORA service, from carpet cleaning at $40 per room to upholstery at $29 per seat, with the same rates in all 20 cities we serve. Your total is confirmed before any work begins, never hourly and never a surprise.
          </p>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-300">
            <a href="/" onClick={(event) => navigateFromBreadcrumb(event, '/')} className="transition-colors hover:text-primary">
              Home
            </a>
            <span aria-hidden="true">→</span>
            <a
              href="/cleaning-services-pricing"
              onClick={(event) => navigateFromBreadcrumb(event, '/cleaning-services-pricing')}
              aria-current="page"
              className="font-semibold text-primary"
            >
              Pricing
            </a>
          </nav>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={onOpenQuote} className="btn-primary-tw">
              <span>Get a Free Quote</span>
              <ArrowRight size={18} />
            </button>
            <WhatsAppLink />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-50 py-16 dark:bg-dark-bg lg:py-20" data-reveal>
        <div className="pointer-events-none absolute left-0 top-24 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl dark:bg-orange-500/5" />
        <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl dark:bg-cyan-500/5" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <SectionBadge>Main services</SectionBadge>
            <h2 className="mb-4 text-3xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              Carpet, Upholstery &amp; Tile Cleaning Prices
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Each price below covers the full cleaning process for our carpet, upholstery, and tile cleaning services, including stain pre-treatment and hot water extraction. The same prices apply in all 20 cities we serve, with no travel fees.
            </p>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-3 xl:gap-6">
            {mainServices.map((service) => (
              <article
                key={service.id}
                className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-dark-card"
              >
                <div className="flex min-h-[90px] items-center gap-3 bg-navy px-5 py-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-white/10">
                    <Sparkles size={23} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-extrabold leading-tight text-white">{service.name}</h3>
                    <p className="mt-1 text-xs font-bold text-primary">{service.priceSummary}</p>
                  </div>
                </div>
                <PricingRows rows={service.rows} />
                <div className="mt-auto px-5 py-4">
                  <DetailsLink href={service.href}>{service.linkText}</DetailsLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-dark-surface lg:py-20" data-reveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <SectionBadge>Specialty services</SectionBadge>
            <h2 className="text-3xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              Specialty Service Prices
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialtyServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-card dark:border-slate-800 dark:bg-dark-card"
              >
                <h3 className="mb-4 font-heading font-extrabold text-slate-900 dark:text-white">{service.name}</h3>
                <div className="flex-grow">
                  <PricingRows rows={service.rows} />
                </div>
                <div className="mt-4">
                  <DetailsLink href={service.href}>{service.linkText}</DetailsLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-dark-bg lg:py-20" data-reveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <SectionBadge>Price examples</SectionBadge>
            <h2 className="mb-4 text-3xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              What Real Cleaning Jobs Cost
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Per-room and per-seat prices are easier to picture with real homes in mind. These examples use the exact rates above, and our{' '}
              <a href="/blog/how-much-does-carpet-cleaning-cost-in-north-hollywood" className="font-semibold text-primary underline underline-offset-2">
                Los Angeles carpet cleaning cost guide
              </a>{' '}
              goes deeper into how room count, stairs, and add-ons shape a final bill.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {priceExamples.map((example) => (
              <article key={example.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-dark-card">
                <h3 className="mb-3 font-heading text-lg font-extrabold text-slate-900 dark:text-white">{example.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{example.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm font-semibold text-slate-600 dark:text-slate-300">
            These totals are the same in all 20 cities we serve, with no travel fees.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-dark-surface lg:py-20" data-reveal>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionBadge>Good to know</SectionBadge>
            <h2 className="mb-6 text-3xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              What Affects Your Final Price?
            </h2>
            <div className="space-y-5">
              {priceFactors.map((factor) => (
                <div key={factor.title} className="flex gap-3.5">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <h3 className="mb-0.5 text-sm font-bold text-slate-900 dark:text-white">{factor.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{factor.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border-2 border-primary/30 bg-slate-50 p-7 shadow-card dark:bg-dark-card sm:p-8">
            <h2 className="mb-4 font-heading text-xl font-extrabold text-slate-900 dark:text-white">Our Pricing Promise</h2>
            <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              We quote using the rates on this page, confirm your total before we start, and charge exactly that amount when the job is done. No hourly billing, no surprise add-ons at the door, and if a treated spot reappears within 7 days, we come back to re-treat it free.
            </p>
            <ul className="mb-8 space-y-2.5">
              {[
                'Price confirmed before work starts',
                'No hidden fees or travel fees',
                'Bundle rates on every eligible item',
                '7-day re-treat guarantee',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <CheckCircle2 size={17} className="shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3">
              <button type="button" onClick={onOpenQuote} className="btn-primary-tw w-full justify-center">
                <span>Get My Free Quote</span>
                <ArrowRight size={16} />
              </button>
              <WhatsAppLink className="w-full" />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-dark-bg lg:py-20" data-reveal>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <SectionBadge>Frequently asked questions</SectionBadge>
            <h2 className="mb-4 text-3xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              Carpet and Upholstery Cleaning Price Questions
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              These answers cover the pricing questions homeowners ask most. Questions about drying, preparation, and aftercare are answered in the{' '}
              <a href="/faq" className="font-semibold text-primary underline underline-offset-2">full IQORA cleaning FAQ</a>.
            </p>
          </div>
          <div className="space-y-5">
            {faqs.map(({ question, answer }) => (
              <article key={question} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-dark-card">
                <h3 className="mb-2 font-heading text-base font-extrabold text-slate-900 dark:text-white">{question}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mb-12 overflow-hidden bg-secondary py-16 lg:mb-16 lg:py-20" data-reveal>
        <div className="pointer-events-none absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-heading font-extrabold tracking-tight text-white lg:text-4xl">
            Ready for Cleaner Carpets and Furniture?
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-slate-300 sm:text-base">
            Tell us what needs cleaning and we’ll confirm your exact price before any work begins, with no hourly charges or hidden fees. You can also reach us directly through IQORA’s phone, WhatsApp, and email contact options.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" onClick={onOpenQuote} className="btn-primary-tw w-full sm:w-auto">
              <span>Get My Free Quote</span>
              <ArrowRight size={16} />
            </button>
            <WhatsAppLink className="w-full sm:w-auto" />
            <a
              href={PHONE_HREF}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
            >
              <Phone size={17} className="text-primary" />
              <span>{PHONE}</span>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold text-slate-300">
            <span>Same-day appointments</span>
            <span>No travel fees</span>
            <span>20 cities served</span>
          </div>
        </div>
      </section>
    </div>
  );
}
