import React, { useEffect } from 'react';
import { ArrowRight, Home, MapPin } from 'lucide-react';

const PAGE_TITLE = 'Page Not Found | IQORA Cleaning Services';
const PAGE_DESCRIPTION =
  'The page you requested could not be found. Return home or browse IQORA cleaning services and service areas.';

export default function NotFoundPage({ onNavigate, onOpenQuote }) {
  useEffect(() => {
    document.title = PAGE_TITLE;

    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.name = 'description';
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.content = PAGE_DESCRIPTION;

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = 'noindex, follow';

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.remove();
    }

    return () => {
      const existingRobots = document.querySelector('meta[name="robots"]');
      if (existingRobots?.content === 'noindex, follow') {
        existingRobots.remove();
      }
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-navy py-24 text-center text-white lg:py-32">
      <div
        className="absolute inset-0 bg-[url('/assets/404-bg.jpg')] bg-cover bg-center opacity-25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/92 to-navy"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 font-heading text-7xl font-extrabold tracking-tight text-primary sm:text-8xl">
          404
        </p>
        <div className="badge-tag mx-auto mb-5">Page not found</div>
        <h1 className="mb-4 text-3xl font-heading font-extrabold text-white sm:text-4xl lg:text-5xl">
          This page doesn’t exist
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          The link may be outdated, mistyped, or the page may have moved. Head
          back home, browse our cleaning services, or request a free quote and
          we’ll help you from there.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="btn-primary-tw inline-flex w-full items-center justify-center gap-2 sm:w-auto"
          >
            <Home size={16} />
            <span>Go to Homepage</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/cleaning-services')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
          >
            <span>View Services</span>
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/areas-we-serve')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
          >
            <MapPin size={16} />
            <span>Areas We Serve</span>
          </button>
        </div>

        {onOpenQuote && (
          <button
            type="button"
            onClick={onOpenQuote}
            className="mt-4 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Or get a free cleaning quote
          </button>
        )}
      </div>
    </section>
  );
}
