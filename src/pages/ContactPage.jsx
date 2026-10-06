import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ContactCards from '../components/ContactCards';
import ContactSection from '../components/ContactSection';
import LocationMap from '../components/LocationMap';
import contactSchema from '../data/contactPageSchema.json?raw';
import { BRAND } from '../data/siteData';

export default function ContactPage({ onOpenQuote, onNavigate }) {
  const scrollToQuote = () => {
    const quoteSection = document.getElementById('quote');
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (onNavigate) onNavigate('/contact-us');
  };

  useEffect(() => {
    document.title = 'Contact IQORA Cleaning Services | Free Quote in Los Angeles';

    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.setAttribute('name', 'description');
      document.head.appendChild(descriptionMeta);
    }

    descriptionMeta.setAttribute('content', `Contact IQORA Cleaning Services for a free carpet, upholstery, or tile cleaning quote. Call ${BRAND.phone}, message us on WhatsApp, or use our quote form.`);
  }, []);

  return (
    <div className="contactpage-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: contactSchema }} />
      <Hero
        badge="Los Angeles · Orange County · Inland Empire"
        title="Contact IQORA Cleaning Services"
        currentPage="Contact Us"
        subtitle="Call, send a WhatsApp message, or fill out the quote form below for a free, no-obligation price on carpet, upholstery, tile and grout, or specialty cleaning. Photos of the job are always welcome and help us give you a more accurate quote."
        onOpenQuote={scrollToQuote}
        onNavigate={onNavigate}
        crumbs={[{ label: 'Contact Us' }]}
      />
      <div className="relative z-10 bg-white">
        <ContactCards />
        <ContactSection onOpenQuote={scrollToQuote} />
        <LocationMap />
      </div>
    </div>
  );
}
