import React from 'react';
import Hero from '../components/Hero';
import CompanyStory from '../components/about/CompanyStory';
import FounderSection from '../components/about/FounderSection';
import MarqueeBanner from '../components/home/MarqueeBanner';
import CleaningProcess from '../components/about/CleaningProcess';
import AboutStats from '../components/about/AboutStats';
import TeamBanner from '../components/about/TeamBanner';
import FAQSection from '../components/about/FAQSection';
import aboutPageSchema from '../data/aboutPageSchema.json?raw';

export default function AboutPage({ theme, onOpenQuote, onNavigate }) {
  return (
    <div className="aboutpage-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: aboutPageSchema }} />
      <Hero
        badge="Our story"
        title="About IQORA Cleaning Services"
        currentPage="About Us"
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        crumbs={[{ label: "Home", onClick: () => onNavigate('/') }, { label: "About Us" }]}
      />
      <div className="relative z-10 bg-white">
        <CompanyStory onOpenQuote={onOpenQuote} />
        <FounderSection onOpenQuote={onOpenQuote} />
        <MarqueeBanner />
        <CleaningProcess onOpenQuote={onOpenQuote} />
        <AboutStats />
        <TeamBanner />
        <FAQSection />
      </div>
    </div>
  );
}
