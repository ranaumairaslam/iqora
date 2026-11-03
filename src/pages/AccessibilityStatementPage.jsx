import React from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const AccessibilityStatementPage = ({ onOpenQuote, onNavigate, currentPage }) => {
  const sections = [
    { id: "our-approach", title: "Our Approach" },
    { id: "ongoing-improvements", title: "Ongoing Improvements" },
    { id: "other-ways-to-reach-us", title: "Other Ways to Reach Us" },
    { id: "report-an-accessibility-issue", title: "Report an Accessibility Issue" }
  ];

  return (
    <LegalPageLayout
      title="Accessibility Statement"
      subtitle="Our commitment to digital accessibility for all users"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      {/* Preamble */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
              IQORA Cleaning Services is committed to making our website
              usable for everyone, including people with disabilities. We want
              every visitor to be able to find information about our services,
              check prices, and request a quote easily.
            </p>
      </div>

      {/* Sections */}
      
      <LegalSectionCard 
        id="our-approach" 
        title="Our Approach" 
        index="01"
      >
        <p>
                We aim to meet the Web Content Accessibility Guidelines (WCAG)
                2.2, Level AA. Our ongoing efforts include:
              </p>

              <ul>
                <li>Descriptive text alternatives for images</li>
                <li>Clear heading structure</li>
                <li>Sufficient color contrast</li>
                <li>Keyboard-accessible navigation</li>
                <li>Clear form labels and instructions</li>
                <li>Mobile and browser zoom support</li>
              </ul>
      </LegalSectionCard>

      <LegalSectionCard 
        id="ongoing-improvements" 
        title="Ongoing Improvements" 
        index="02"
      >
        <p>
                Accessibility is an ongoing effort. We review our website
                regularly and fix issues as we find them. Some content, such
                as embedded maps or third-party tools, may not yet be fully
                accessible.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="other-ways-to-reach-us" 
        title="Other Ways to Reach Us" 
        index="03"
      >
        <p>
                If any part of our website is difficult to use, you can always
                get a quote, ask questions, or book a cleaning another way:
              </p>

              <ul>
                <li>
                  <strong>Phone:</strong> +1 (559) 824-0198
                </li>
                <li>
                  <strong>WhatsApp or text:</strong> +1 (559) 824-0198
                </li>
                <li>
                  <strong>Email:</strong> contact@iqoracleaningservices.com
                </li>
              </ul>

              <p>
                We're happy to help in English, Spanish, Hindi, or Punjabi.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="report-an-accessibility-issue" 
        title="Report an Accessibility Issue" 
        index="04"
      >
        <p>
                If you run into an accessibility barrier on our website,
                please let us know. Tell us the page where you had trouble,
                what you were trying to do, and the device or assistive
                technology you were using, if you're comfortable sharing it.
              </p>

              <p>
                We aim to respond within 2 business days and will work with
                you to provide the information or service you need.
              </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default AccessibilityStatementPage;

