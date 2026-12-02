import React, { useEffect } from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const PAGE_TITLE = "7-Day Satisfaction Guarantee | IQORA Cleaning Services";
const PAGE_DESCRIPTION =
  "If a spot we treated reappears within 7 days of your IQORA cleaning, we come back and re-treat it free. See what's covered and how to make a request.";

const contentLinkClass = "font-semibold text-[#1B9FE6] hover:underline";

const SatisfactionGuaranteePage = ({ onOpenQuote, onNavigate, currentPage }) => {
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
    { id: "what-the-guarantee-covers", title: "What the Guarantee Covers" },
    { id: "what-the-guarantee-doesn-t-cover", title: "What the Guarantee Doesn't Cover" },
    { id: "how-to-make-a-request", title: "How to Make a Request" },
    { id: "what-happens-next", title: "What Happens Next" },
    { id: "re-service-not-refunds", title: "Re-Service, Not Refunds" },
    { id: "contact-us", title: "Contact Us" },
  ];

  return (
    <LegalPageLayout
      title="Our 7-Day Satisfaction Guarantee"
      subtitle="If a treated spot reappears within 7 days, we come back and re-treat it free"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
          We want every IQORA customer to be happy with their cleaning. If a
          spot we treated reappears within 7 days of your cleaning, let us know
          and we'll come back to re-treat it at no charge. No arguments, no
          extra fees.
        </p>
      </div>

      <LegalSectionCard
        id="what-the-guarantee-covers"
        title="What the Guarantee Covers"
        index="01"
      >
        <p>Our guarantee covers:</p>

        <ul>
          <li>
            Spots that reappear after drying, including stains that wick back up
            from deeper in the carpet backing or pad
          </li>
          <li>Areas we missed that were part of the confirmed job</li>
          <li>
            Cleaning results that don't meet the standard we described before
            starting, for any item included in your confirmed price
          </li>
        </ul>
      </LegalSectionCard>

      <LegalSectionCard
        id="what-the-guarantee-doesn-t-cover"
        title="What the Guarantee Doesn't Cover"
        index="02"
      >
        <p>Some things can't be fixed by cleaning, so they aren't covered:</p>

        <ul>
          <li>
            Stains we identified before starting as permanent or unlikely to
            come out, such as bleach spots, color loss, dye stains, or burns
          </li>
          <li>
            Pre-existing damage, including wear, fraying, fading, sun damage, or
            loose seams
          </li>
          <li>
            Pet urine that has soaked into padding or subfloors, beyond what we
            explained before the cleaning
          </li>
          <li>
            New spills, stains, or soiling that happen after our visit
          </li>
          <li>Items or areas that weren't part of your confirmed job</li>
          <li>
            Problems caused by store-bought spot cleaners or other products used
            on the area after our visit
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
            Contact us within 7 days of your cleaning by phone, WhatsApp, or
            email.
          </li>
          <li>
            Send a photo of the spot or area if you can. It helps us understand
            the issue and plan the return visit.
          </li>
          <li>
            Leave the area as it is. Please don't apply spot sprays or other
            cleaners, since they can make the stain harder to remove and may
            affect coverage.
          </li>
        </ol>
      </LegalSectionCard>

      <LegalSectionCard id="what-happens-next" title="What Happens Next" index="04">
        <p>
          We'll review your request and schedule a return visit at a time that
          works for you. During that visit, we re-treat the area at no charge.
          If we find that the issue is permanent or falls outside the guarantee,
          we'll explain why honestly.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="re-service-not-refunds"
        title="Re-Service, Not Refunds"
        index="05"
      >
        <p>
          Our guarantee is a re-service guarantee. We fix the problem by
          returning to re-treat it, rather than issuing refunds. This lets us
          stand behind our work while keeping our posted prices low for every
          customer.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="contact-us" title="Contact Us" index="06">
        <p>
          <strong>Phone or WhatsApp:</strong> +1 (559) 824-0198
          (Monday–Friday, 9 AM–5 PM)
          <br />
          <strong>Email:</strong> iqoracleaningservices@gmail.com
        </p>

        <p>
          Questions about what cleaning can achieve before you book? Our{" "}
          <a
            href="/portfolio/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.("/portfolio");
            }}
            className={contentLinkClass}
          >
            before-and-after cleaning photos
          </a>{" "}
          show realistic results, including stains that faded rather than
          disappeared.
        </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default SatisfactionGuaranteePage;
