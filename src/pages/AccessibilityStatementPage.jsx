import React, { useEffect } from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const PAGE_TITLE = "Accessibility Statement | IQORA Cleaning Services";
const PAGE_DESCRIPTION =
  "IQORA Cleaning Services is committed to making our website accessible to everyone. Learn about our efforts and how to report accessibility issues.";

const AccessibilityStatementPage = ({ onOpenQuote, onNavigate, currentPage }) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;

    let descriptionMeta = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute("content") || "";

    if (!descriptionMeta) {
      descriptionMeta = document.createElement("meta");
      descriptionMeta.name = "description";
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.setAttribute("content", PAGE_DESCRIPTION);

    return () => {
      document.title = previousTitle;
      if (descriptionMeta) {
        descriptionMeta.setAttribute("content", previousDescription);
      }
    };
  }, []);

  const sections = [
    { id: "our-approach", title: "Our Approach" },
    { id: "ongoing-improvements", title: "Ongoing Improvements" },
    { id: "other-ways-to-reach-us", title: "Other Ways to Reach Us" },
    { id: "report-an-accessibility-issue", title: "Report an Accessibility Issue" },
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
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
          IQORA Cleaning Services is committed to making our website usable for
          everyone, including people with disabilities. We want every visitor to
          be able to find information about our services, check prices, and
          request a quote easily.
        </p>
      </div>

      <LegalSectionCard id="our-approach" title="Our Approach" index="01">
        <p>
          We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2,
          Level AA. Our ongoing efforts include:
        </p>

        <ul>
          <li>Descriptive text alternatives for images</li>
          <li>
            Clear heading structure so pages can be navigated with screen
            readers
          </li>
          <li>Sufficient color contrast between text and backgrounds</li>
          <li>Website navigation that works with a keyboard alone</li>
          <li>Form fields with clear labels and instructions</li>
          <li>Pages that work on mobile devices and with browser zoom</li>
        </ul>
      </LegalSectionCard>

      <LegalSectionCard
        id="ongoing-improvements"
        title="Ongoing Improvements"
        index="02"
      >
        <p>
          Accessibility is an ongoing effort. We review our website regularly
          and fix issues as we find them. Some content, such as embedded maps or
          third-party tools, may not yet be fully accessible, and we're working
          to improve these where we can.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="other-ways-to-reach-us"
        title="Other Ways to Reach Us"
        index="03"
      >
        <p>
          If any part of our website is difficult to use, you can always get a
          quote, ask questions, or book a cleaning another way:
        </p>

        <ul>
          <li>
            <strong>Phone:</strong> +1 (559) 824-0198 (Monday–Friday, 9 AM–5
            PM)
          </li>
          <li>
            <strong>WhatsApp or text:</strong> +1 (559) 824-0198
          </li>
          <li>
            <strong>Email:</strong> iqoracleaningservices@gmail.com
          </li>
        </ul>

        <p>We're happy to help in English, Spanish, Hindi, or Punjabi.</p>
      </LegalSectionCard>

      <LegalSectionCard
        id="report-an-accessibility-issue"
        title="Report an Accessibility Issue"
        index="04"
      >
        <p>
          If you run into an accessibility barrier on our website, please let us
          know. Tell us the page where you had trouble, what you were trying to
          do, and the device or assistive technology you were using, if you're
          comfortable sharing it. We aim to respond within 2 business days and
          will work with you to provide the information or service you need.
        </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default AccessibilityStatementPage;
