import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function FounderSection({ onOpenQuote }) {
  return (
    <section className="bg-slate-50 py-16 lg:py-24 dark:bg-dark-bg/60" data-reveal>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="badge-tag">The person behind the clean</div>
            
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              Meet Gurbaj Singh, Founder of IQORA
            </h2>
            
            <div className="space-y-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
              <p>
                Gurbaj Singh spent five years cleaning carpets, sofas, and tile in homes across Southern California before starting IQORA in 2025. In that time he cleaned more than 1,000 homes, from studio apartments with a single stained rug to family houses with several bedrooms, stairs, and oversized sectionals.
              </p>
              <p>
                Those years taught him what customers value most. They want to know the price before anyone touches their carpet, they want to hear honestly whether a stain will come out, and they want someone who treats their home with care. IQORA is built around those three things. Prices are published on our <a href="/cleaning-services-pricing" className="font-semibold text-primary hover:underline">carpet and upholstery cleaning price list</a>, every total is confirmed before work begins, and if a treated spot comes back within 7 days, we return to re-treat it at no charge.
              </p>
              <p>
                Gurbaj speaks with customers in English, Spanish, Hindi, and Punjabi, and he still sets the standard for how every IQORA job is quoted, cleaned, and finished.
              </p>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenQuote}
                className="btn-primary-tw w-full sm:w-auto"
              >
                <span>Get a Free Quote</span>
                <ShieldCheck size={16} />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] sm:h-[500px] border border-slate-200 dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop" 
                alt="Gurbaj Singh, founder of IQORA Cleaning Services"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
