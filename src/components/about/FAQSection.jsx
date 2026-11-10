import React from 'react';
import FaqAccordion from '../shared/FaqAccordion';

export default function FAQSection() {
  const faqs = [
    {
      q: 'Where is IQORA based?',
      a: "IQORA is based in North Hollywood, in the city of Los Angeles, and serves 20 cities across Los Angeles County, Orange County, the Inland Empire, and Thousand Oaks. We come to your home, so there's no shop to visit, and the same prices apply everywhere.",
    },
    {
      q: 'Why did Gurbaj Singh start IQORA?',
      a: "After five years of cleaning carpets and furniture in other people's homes, Gurbaj wanted a business where customers knew the price upfront and heard the truth about their stains. IQORA, founded in 2025, is built around those two ideas from the ground up.",
    },
    {
      q: 'How many homes has Gurbaj cleaned?',
      a: 'Gurbaj has cleaned more than 1,000 homes over his five years of hands-on work, from small apartments with one stained rug to family houses with several rooms, stairs, and sectionals. That range of experience shapes how every IQORA job is planned and priced.',
    },
    {
      q: 'What languages does IQORA speak?',
      a: "We speak English, Spanish, Hindi, and Punjabi. You can call, message on WhatsApp, or talk through your cleaning in whichever language you're most comfortable with, so nothing about your job, your stains, or your price gets lost in translation.",
    },
    {
      q: 'Is IQORA a franchise or a national chain?',
      a: 'No. IQORA Cleaning Services is an independent, locally owned company, not a franchise or a national chain. Decisions about pricing, products, and how each home is cleaned are made by the owner, which is why our prices stay simple and published.',
    },
    {
      q: 'Does IQORA offer general house cleaning?',
      a: "No. We specialize in carpets, upholstery, tile and grout, area rugs, mattresses, leather couches, curtains, and fabric protection. We don't offer general house cleaning like dusting, kitchens, or bathrooms, which lets us focus fully on deep cleaning.",
    },
    {
      q: 'Why does IQORA publish its prices?',
      a: "Because surprises at the door are one of the most common complaints about carpet cleaners. Publishing every price lets you check the cost before you call, compare us fairly with anyone else, and know that the price you're quoted is the one you'll pay.",
    },
    {
      q: 'What cleaning products does IQORA use?',
      a: "We use standard professional cleaning products chosen to be low-residue and suitable for homes with kids and pets. Hot water extraction rinses most of the solution back out of the fibers, so carpets and fabrics don't stay sticky or attract dirt faster.",
    },
    {
      q: 'How is IQORA different from a national carpet cleaning chain?',
      a: 'National chains often advertise low teaser prices and add charges once the technician arrives. As a local company, IQORA posts real prices, charges no travel fees across 20 cities, and gives you a direct line to the business instead of a call center.',
    },
    {
      q: 'What has five years of cleaning taught Gurbaj?',
      a: "Mostly to be honest about results. Five years of cleaning showed Gurbaj that customers value a straight answer over a big promise, so we tell you upfront which stains will come out, which will fade, and when damage can't be fixed by cleaning at all.",
    },
  ];

  return (
    <section className="bg-white py-16 dark:bg-dark-surface lg:py-20" data-reveal>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
            Questions About IQORA
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            These answers cover who we are, where we work, and how we approach every job. Questions about pricing, scheduling, and aftercare are answered in the full{' '}
            <a href="/faq" className="font-semibold text-primary underline underline-offset-2">
              IQORA cleaning FAQ
            </a>
            .
          </p>
        </div>

        <FaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}
