import React, { useEffect } from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const PAGE_TITLE = "Terms of Service | IQORA Cleaning Services";
const PAGE_DESCRIPTION =
  "The terms that apply when you use the IQORA Cleaning Services website or book carpet, upholstery, tile, and specialty cleaning services with us.";

const contentLinkClass = "font-semibold text-[#1B9FE6] hover:underline";

const TermsOfServicePage = ({ onOpenQuote, onNavigate, currentPage }) => {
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
    { id: "our-services", title: "Our Services" },
    { id: "quotes-and-pricing", title: "Quotes and Pricing" },
    { id: "booking-and-access", title: "Booking and Access" },
    {
      id: "your-responsibilities-before-and-during-the-visit",
      title: "Your Responsibilities Before and During the Visit",
    },
    { id: "results-and-limitations", title: "Results and Limitations" },
    { id: "drying-and-safety-after-cleaning", title: "Drying and Safety After Cleaning" },
    { id: "payment", title: "Payment" },
    { id: "cancellations-and-rescheduling", title: "Cancellations and Rescheduling" },
    { id: "satisfaction-guarantee", title: "Satisfaction Guarantee" },
    { id: "damage-claims", title: "Damage Claims" },
    { id: "photos", title: "Photos" },
    { id: "website-use", title: "Website Use" },
    { id: "governing-law", title: "Governing Law" },
    { id: "changes-to-these-terms", title: "Changes to These Terms" },
    { id: "contact-us", title: "Contact Us" },
  ];

  return (
    <LegalPageLayout
      title="Terms of Service"
      subtitle="Rules and guidelines for using our website and services"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
          These Terms of Service ("Terms") apply to your use of
          iqoracleaningservices.com and to any cleaning services you book with
          IQORA Cleaning Services LLC ("IQORA," "we," "us," or "our"). By using
          our website or booking a service, you agree to these Terms. Please
          read them carefully.
        </p>
      </div>

      <LegalSectionCard id="our-services" title="Our Services" index="01">
        <p>
          IQORA provides residential carpet, upholstery, tile and grout, area
          rug, mattress, leather couch, and curtain cleaning, as well as
          Scotchgard fabric protection, in our Southern California service
          area. We do not provide general house cleaning such as dusting,
          kitchens, or bathrooms. Service descriptions on our website explain
          our methods and typical results but are not guarantees of specific
          outcomes.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="quotes-and-pricing" title="Quotes and Pricing" index="02">
        <p>
          Our prices are published on our{" "}
          <a
            href="/cleaning-services-pricing/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.("/cleaning-services-pricing");
            }}
            className={contentLinkClass}
          >
            pricing page
          </a>{" "}
          and apply in all 20 cities we serve, with no travel fees. Quotes are
          based on the information you provide, such as the number of rooms,
          seats, items, or square footage. Before any work begins, we confirm
          the total price with you on site. If the job differs from what was
          described, for example additional rooms or items, we will explain the
          difference and get your approval before proceeding. You are never
          charged for work you didn't approve.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="booking-and-access" title="Booking and Access" index="03">
        <p>
          When you book, you agree to provide accurate information about the
          job, your address, and how to access your home. An adult (18 or
          older) must be present when we arrive to provide access and approve
          the confirmed price. You are responsible for arranging any building
          access, gate codes, parking permits, or elevator reservations needed
          for the visit.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="your-responsibilities-before-and-during-the-visit"
        title="Your Responsibilities Before and During the Visit"
        index="04"
      >
        <p>To help the cleaning go safely and smoothly, you agree to:</p>

        <ul>
          <li>
            Remove small items, breakables, valuables, and anything sitting on
            the floor from the areas being cleaned
          </li>
          <li>
            Tell us about known stains, pet accidents, previous treatments, or
            fabric issues before we start
          </li>
          <li>Keep children and pets away from the work area while we clean</li>
          <li>
            Provide access to a standard electrical outlet and a water tap,
            which our portable equipment requires
          </li>
        </ul>

        <p>
          We are not responsible for loss of or damage to valuables or fragile
          items left in the work area.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="results-and-limitations"
        title="Results and Limitations"
        index="05"
      >
        <p>
          Cleaning results depend on fiber type, stain type, age, previous
          treatments, and wear. While we work to achieve the best possible
          result, we cannot guarantee complete removal of every stain or odor.
          In particular:
        </p>

        <ul>
          <li>
            <strong>Permanent stains and color loss.</strong> Stains that have
            permanently dyed or bleached fibers, including bleach, some
            medications, and certain cleaners, cannot be removed by cleaning.
          </li>
          <li>
            <strong>Pre-existing damage.</strong> Wear, fraying, fading, sun
            damage, shrinkage, loose seams, delamination, or prior damage may
            become more noticeable after cleaning, and we are not responsible
            for these conditions.
          </li>
          <li>
            <strong>Pet urine.</strong> Urine that has reached carpet padding
            or subfloors may leave stains or odors that cleaning cannot fully
            remove.
          </li>
          <li>
            <strong>Wicking.</strong> Some stains may reappear as carpet dries.
            These are covered by our{" "}
            <a
              href="/satisfaction-guarantee/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("/satisfaction-guarantee");
              }}
              className={contentLinkClass}
            >
              satisfaction guarantee
            </a>
            .
          </li>
          <li>
            <strong>Fabric codes.</strong> We check cleaning codes before
            working on upholstery. We may decline to clean items labeled "X"
            (vacuum only) or items we believe could be damaged by cleaning.
          </li>
        </ul>

        <p>We will tell you about any concerns we notice before starting.</p>
      </LegalSectionCard>

      <LegalSectionCard
        id="drying-and-safety-after-cleaning"
        title="Drying and Safety After Cleaning"
        index="06"
      >
        <p>
          Carpets typically take about 6 to 12 hours to dry, and upholstery a
          few hours, depending on conditions. Damp carpet can be slippery,
          especially where it meets hard floors, so please walk carefully.
          Don't place furniture back on damp carpet without protective tabs or
          blocks under the legs, as wood stains and rust can transfer. We are
          not responsible for injuries or damage resulting from failure to
          follow drying and safety guidance.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="payment" title="Payment" index="07">
        <p>
          We accept cash, major credit and debit cards, Zelle, and Venmo.
          Payment is due once the cleaning is complete. No deposit is required
          to book. Unpaid balances may be referred for collection as permitted
          by law.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="cancellations-and-rescheduling"
        title="Cancellations and Rescheduling"
        index="08"
      >
        <p>
          Cancellations and rescheduling are governed by our{" "}
          <a
            href="/cancellation-policy/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.("/cancellation-policy");
            }}
            className={contentLinkClass}
          >
            cancellation and rescheduling policy
          </a>
          .
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="satisfaction-guarantee"
        title="Satisfaction Guarantee"
        index="09"
      >
        <p>
          If a spot we treated reappears within 7 days of your cleaning, we
          will return to re-treat it at no charge, as described in our{" "}
          <a
            href="/satisfaction-guarantee/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.("/satisfaction-guarantee");
            }}
            className={contentLinkClass}
          >
            satisfaction guarantee
          </a>
          . The guarantee is a re-service guarantee, not a money-back
          guarantee.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="damage-claims" title="Damage Claims" index="10">
        <p>
          If you believe something was damaged during our service, contact us
          within 7 days of the cleaning, with photos if possible, and give us
          the opportunity to inspect the item. We will review every claim in
          good faith. To the extent permitted by law, our liability for any
          claim related to our services is limited to the amount you paid for
          the service in question, and we are not liable for pre-existing
          conditions or for indirect or consequential damages.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="photos" title="Photos" index="11">
        <p>
          We may photograph items before and after cleaning to document
          conditions and results. We will only use these photos in our
          portfolio or marketing with your permission, and never in a way that
          identifies your home or family.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="website-use" title="Website Use" index="12">
        <p>
          The content on our website, including text, images, and logos,
          belongs to IQORA and may not be copied for commercial use without
          permission. We work to keep website information accurate and current,
          but prices, services, and availability may change. The prices
          confirmed for your booking are the prices that apply.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="governing-law" title="Governing Law" index="13">
        <p>
          These Terms are governed by the laws of the State of California. Any
          dispute related to these Terms or our services will be handled in the
          courts located in Los Angeles County, California.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="changes-to-these-terms"
        title="Changes to These Terms"
        index="14"
      >
        <p>
          We may update these Terms from time to time. Changes will be posted
          on this page with a new "Last updated" date and apply to bookings
          made after that date.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="contact-us" title="Contact Us" index="15">
        <p>
          <strong>IQORA Cleaning Services LLC</strong>
          <br />
          North Hollywood, CA 91605
          <br />
          Phone: +1 (559) 824-0198
          <br />
          Email: iqoracleaningservices@gmail.com
        </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default TermsOfServicePage;
