import React from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const SatisfactionGuaranteePage = ({ onOpenQuote, onNavigate, currentPage }) => {
  const sections = [
    { id: "what-the-guarantee-covers", title: "What the Guarantee Covers" },
    { id: "what-the-guarantee-doesn-t-cover", title: "What the Guarantee Doesn't Cover" },
    { id: "how-to-make-a-request", title: "How to Make a Request" },
    { id: "what-happens-next", title: "What Happens Next" },
    { id: "re-service-not-refunds", title: "Re-Service, Not Refunds" },
    { id: "contact-us", title: "Contact Us" }
  ];

  return (
    <LegalPageLayout
      title="Our 7-Day Satisfaction Guarantee"
      subtitle="Our commitment to your satisfaction and quality results"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      {/* Preamble */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
              We want every IQORA customer to be happy with their cleaning.
              If a spot we treated reappears within 7 days of your cleaning,
              let us know and we'll come back to re-treat it at no charge.
              No arguments, no extra fees.
            </p>
      </div>

      {/* Sections */}
      
      <LegalSectionCard 
        id="what-the-guarantee-covers" 
        title="What the Guarantee Covers" 
        index="01"
      >
        <ul>
                <li>
                  <strong>Spots that reappear</strong> after drying.
                </li>
                <li>
                  <strong>Areas we missed</strong> that were part of the
                  confirmed job.
                </li>
                <li>
                  <strong>Cleaning results</strong> that don't meet the
                  standard we described before starting.
                </li>
              </ul>
      </LegalSectionCard>

      <LegalSectionCard 
        id="what-the-guarantee-doesn-t-cover" 
        title="What the Guarantee Doesn't Cover" 
        index="02"
      >
        <ul>
                <li>Permanent stains, bleach spots, burns, or color loss.</li>
                <li>Pre-existing damage, fading, fraying, or loose seams.</li>
                <li>Pet urine that has soaked into padding or subfloors.</li>
                <li>New spills or stains after our visit.</li>
                <li>Areas that weren't part of the confirmed job.</li>
                <li>
                  Problems caused by products used after our visit.
                </li>
              </ul>
      </LegalSectionCard>

      <LegalSectionCard 
        id="how-to-make-a-request" 
        title="How to Make a Request" 
        index="03"
      >
        <ol className="list-decimal space-y-3 pl-6">
                <li>
                  <strong>Contact us within 7 days</strong> of your cleaning.
                </li>
                <li>
                  <strong>Send a photo</strong> of the spot if possible.
                </li>
                <li>
                  <strong>Leave the area as it is.</strong> Don't apply
                  additional spot cleaners.
                </li>
              </ol>
      </LegalSectionCard>

      <LegalSectionCard 
        id="what-happens-next" 
        title="What Happens Next" 
        index="04"
      >
        <p>
                We'll review your request and schedule a return visit at a
                time that works for you. During that visit, we re-treat the
                area at no charge.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="re-service-not-refunds" 
        title="Re-Service, Not Refunds" 
        index="05"
      >
        <p>
                Our guarantee is a re-service guarantee. We fix the problem
                by returning to re-treat it rather than issuing refunds.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="contact-us" 
        title="Contact Us" 
        index="06"
      >
        <p>
                <strong>Phone or WhatsApp:</strong> +1 (559) 824-0198
                <br />
                Monday–Friday, 9 AM–5 PM
                <br />
                <strong>Email:</strong> contact@iqoracleaningservices.com
              </p>

              <p>
                Questions about what cleaning can achieve before you book? See
                our{" "}
                <a
                  href="/portfolio/"
                  className="font-semibold text-[#1B9FE6] hover:underline"
                >
                  before-and-after cleaning photos
                </a>
                .
              </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default SatisfactionGuaranteePage;

