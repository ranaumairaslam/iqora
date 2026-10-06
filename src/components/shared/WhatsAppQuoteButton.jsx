import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_HREF = 'https://wa.me/13239168039?text=Hello%20IQORA%20Cleaning%20Services%2C%20I%20would%20like%20to%20get%20a%20cleaning%20quote.';

export default function WhatsAppQuoteButton({
  className = 'inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-base rounded-xl transition-all duration-300',
  iconSize = 18,
  label = 'Get a Quote on WhatsApp',
}) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
    >
      <WhatsAppIcon size={iconSize} />
      <span>{label}</span>
    </a>
  );
}
