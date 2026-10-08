import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const faqs = [
    {
      q: "Where is IQORA based?",
      a: "IQORA is based in North Hollywood, in the city of Los Angeles, and serves 20 cities across Los Angeles County, Orange County, the Inland Empire, and Thousand Oaks. We come to your home, so there's no shop to visit, and the same prices apply everywhere."
    },
    {
      q: "Why did Gurbaj Singh start IQORA?",
      a: "After five years of cleaning carpets and furniture in other people's homes, Gurbaj wanted a business where customers knew the price upfront and heard the truth about their stains. IQORA, founded in 2025, is built around those two ideas from the ground up."
    },
    {
      q: "How many homes has Gurbaj cleaned?",
      a: "Gurbaj has cleaned more than 1,000 homes over his five years of hands-on work, from small apartments with one stained rug to family houses with several rooms, stairs, and sectionals. That range of experience shapes how every IQORA job is planned and priced."
    },
    {
      q: "What languages does IQORA speak?",
      a: "We speak English, Spanish, Hindi, and Punjabi. You can call, message on WhatsApp, or talk through your cleaning in whichever language you're most comfortable with, so nothing about your job, your stains, or your price gets lost in translation."
    },
    {
      q: "Is IQORA a franchise or a national chain?",
      a: "No. IQORA Cleaning Services is an independent, locally owned company, not a franchise or a national chain. Decisions about pricing, products, and how each home is cleaned are made by the owner, which is why our prices stay simple and published."
    },
    {
      q: "Does IQORA offer general house cleaning?",
      a: "No. We specialize in carpets, upholstery, tile and grout, area rugs, mattresses, leather couches, curtains, and fabric protection. We don't offer general house cleaning like dusting, kitchens, or bathrooms, which lets us focus fully on deep cleaning."
    },
    {
      q: "Why does IQORA publish its prices?",
      a: "Because surprises at the door are one of the most common complaints about carpet cleaners. Publishing every price lets you check the cost before you call, compare us fairly with anyone else, and know that the price you're quoted is the one you'll pay."
    },
    {
      q: "What cleaning products does IQORA use?",
      a: "We use standard professional cleaning products chosen to be low-residue and suitable for homes with kids and pets. Hot water extraction rinses most of the solution back out of the fibers, so carpets and fabrics don't stay sticky or attract dirt faster."
    },
    {
      q: "How is IQORA different from a national carpet cleaning chain?",
      a: "National chains often advertise low teaser prices and add charges once the technician arrives. As a local company, IQORA posts real prices, charges no travel fees across 20 cities, and gives you a direct line to the business instead of a call center."
    },
    {
      q: "What has five years of cleaning taught Gurbaj?",
      a: "Mostly to be honest about results. Five years of cleaning showed Gurbaj that customers value a straight answer over a big promise, so we tell you upfront which stains will come out, which will fade, and when damage can't be fixed by cleaning at all."
    }
  ];

  const [openId, setOpenId] = useState(0);

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-dark-bg" data-reveal>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white">
            Questions About IQORA
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            These answers cover who we are, where we work, and how we approach every job. Questions about pricing, scheduling, and aftercare are answered in the full <a href="/faq" className="text-primary hover:underline">IQORA cleaning FAQ</a>.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={`border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 ${openId === idx ? 'bg-slate-50 dark:bg-dark-surface shadow-md' : 'bg-white dark:bg-dark-surface/50 hover:bg-slate-50 dark:hover:bg-dark-surface'}`}
            >
              <button
                onClick={() => setOpenId(openId === idx ? -1 : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white pr-8">
                  {faq.q}
                </h3>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openId === idx ? 'bg-primary text-slate-950' : 'bg-slate-100 dark:bg-dark-bg text-slate-500'}`}>
                  <ChevronDown size={18} className={`transition-transform duration-300 ${openId === idx ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openId === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
