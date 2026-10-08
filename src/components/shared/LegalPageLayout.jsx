import React, { useState, useEffect } from 'react';
import PageHero from './PageHero';

export const LegalSectionCard = ({ id, title, index, children }) => {
  return (
    <section 
      id={id} 
      className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] scroll-mt-32"
    >
      {title && (
        <div className="flex items-start gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800/50">
          {index && (
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-navy/5 text-navy dark:bg-primary/10 dark:text-primary flex items-center justify-center font-bold text-lg border border-navy/10 dark:border-primary/20">
              {index}
            </div>
          )}
          <h2 className="text-xl sm:text-2xl font-bold text-navy dark:text-white pt-1">
            {title}
          </h2>
        </div>
      )}
      <div className="text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300 space-y-6 [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>ul]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:text-navy [&>h3]:dark:text-white [&>h3]:mt-6 [&>h3]:mb-3">
        {children}
      </div>
    </section>
  );
};

export const LegalPageLayout = ({ 
  title, 
  subtitle, 
  lastUpdated, 
  currentPage,
  onOpenQuote, 
  onNavigate, 
  sections = [],
  children 
}) => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 150; // offset for sticky header

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const section = sectionElements[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageHero
        title={title}
        badge="Legal & Policies"
        subtitle={subtitle}
        currentPage={currentPage}
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        crumbs={[{ label: title }]}
      />

      <div className="bg-slate-50 dark:bg-dark-bg py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Main Content */}
          <div className={`w-full ${sections.length > 0 ? 'lg:w-[65%] xl:w-[70%] order-2 lg:order-1' : 'max-w-4xl mx-auto'}`}>
            {lastUpdated && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 mb-8 shadow-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Last updated: {lastUpdated}
              </div>
            )}
            
            <div className="space-y-8 sm:space-y-10">
              {children}
            </div>
          </div>

          {/* Sticky Sidebar / Table of Contents */}
          {sections.length > 0 && (
            <div className="w-full lg:w-[35%] xl:w-[30%] order-1 lg:order-2">
              <div className="lg:sticky lg:top-32 bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8">
                <h3 className="text-lg font-bold text-navy dark:text-white mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {sections.map((section, idx) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={(e) => scrollToSection(e, section.id)}
                      className={`block py-2.5 px-3 rounded-lg text-sm transition-colors ${
                        activeSection === section.id
                          ? 'bg-navy/5 dark:bg-primary/10 text-primary font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-navy dark:hover:text-white'
                      }`}
                    >
                      <span className="opacity-50 mr-2 text-xs font-mono">{String(idx + 1).padStart(2, '0')}</span>
                      {section.title}
                    </a>
                  ))}
                </nav>
                
                {/* Contact Box inside Sidebar */}
                <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-sm font-semibold text-navy dark:text-white mb-4">Need help?</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                    If you have any questions about these terms, please contact us.
                  </p>
                  <button 
                    onClick={onOpenQuote}
                    className="w-full py-2.5 px-4 bg-navy hover:bg-navy-light text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Contact Support</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
