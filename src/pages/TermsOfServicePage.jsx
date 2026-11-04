import React from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const TermsOfServicePage = ({ onOpenQuote, onNavigate, currentPage }) => {
  const sections = [
    { id: "our-services", title: "Our Services" },
    { id: "quotes-and-pricing", title: "Quotes and Pricing" },
    { id: "booking-and-access", title: "Booking and Access" },
    { id: "your-responsibilities-before-and-during-the-visit", title: "Your Responsibilities Before and During the Visit" },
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
    { id: "contact-us", title: "Contact Us" }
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
      {/* Preamble */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
              These Terms of Service ("Terms") apply to your use of
              iqoracleaningservices.com and to any cleaning services you book
              with IQORA Cleaning Services LLC ("IQORA," "we," "us," or
              "our"). By using our website or booking a service, you agree to
              these Terms.
            </p>
      </div>

      {/* Sections */}
      
      <LegalSectionCard 
        id="our-services" 
        title="Our Services" 
        index="01"
      >
        <p>
                IQORA provides residential carpet, upholstery, tile and grout,
                area rug, mattress, leather couch, and curtain cleaning, as
                well as Scotchgard fabric protection, in our Southern
                California service area.
              </p>
              <p>
                We do not provide general house cleaning such as dusting,
                kitchens, or bathrooms. Service descriptions explain our
                methods and typical results but are not guarantees of specific
                outcomes.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="quotes-and-pricing" 
        title="Quotes and Pricing" 
        index="02"
      >
        <p>
                Our prices are published on our{" "}
                <a
                  href="/cleaning-services-pricing/"
                  className="font-semibold text-[#1B9FE6] hover:underline"
                >
                  pricing page
                </a>{" "}
                and apply in all 20 cities we serve, with no travel fees.
              </p>
              <p>
                Quotes are based on the information you provide. Before work
                begins, we confirm the total price with you on site. If the
                job differs from what was described, we explain the difference
                and get your approval before proceeding.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="booking-and-access" 
        title="Booking and Access" 
        index="03"
      >
        <p>
                When you book, you agree to provide accurate information about
                the job, your address, and how to access your home. An adult
                18 or older must be present when we arrive.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="your-responsibilities-before-and-during-the-visit" 
        title="Your Responsibilities Before and During the Visit" 
        index="04"
      >
        <ul>
                <li>Remove small items and valuables from areas being cleaned.</li>
                <li>Tell us about known stains and previous treatments.</li>
                <li>Keep children and pets away from the work area.</li>
                <li>Provide a standard electrical outlet and water tap.</li>
              </ul>

              <p>
                We are not responsible for loss of or damage to valuables or
                fragile items left in the work area.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="results-and-limitations" 
        title="Results and Limitations" 
        index="05"
      >
        <p>
                Cleaning results depend on fiber type, stain type, age,
                previous treatments, and wear.
              </p>

              <ul>
                <li>
                  <strong>Permanent stains and color loss.</strong> Certain
                  stains and discoloration cannot be removed by cleaning.
                </li>
                <li>
                  <strong>Pre-existing damage.</strong> Wear, fading,
                  shrinkage, loose seams, and prior damage may become more
                  noticeable after cleaning.
                </li>
                <li>
                  <strong>Pet urine.</strong> Urine reaching padding or
                  subfloors may leave stains or odors.
                </li>
                <li>
                  <strong>Wicking.</strong> Some stains may reappear as carpet
                  dries. These are covered by our{" "}
                  <a
                    href="/satisfaction-guarantee/"
                    className="font-semibold text-[#1B9FE6] hover:underline"
                  >
                    Satisfaction Guarantee
                  </a>
                  .
                </li>
                <li>
                  <strong>Fabric codes.</strong> We may decline items labeled
                  "X" or items we believe could be damaged.
                </li>
              </ul>
      </LegalSectionCard>

      <LegalSectionCard 
        id="drying-and-safety-after-cleaning" 
        title="Drying and Safety After Cleaning" 
        index="06"
      >
        <p>
                Carpets typically take about 6 to 12 hours to dry and
                upholstery a few hours depending on conditions. Please follow
                our drying and safety instructions after cleaning.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="payment" 
        title="Payment" 
        index="07"
      >
        <p>
                We accept cash, major credit and debit cards, Zelle, and
                Venmo. Payment is due once the cleaning is complete. No deposit
                is required to book.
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
                  className="font-semibold text-[#1B9FE6] hover:underline"
                >
                  Cancellation & Rescheduling Policy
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
                If a spot we treated reappears within 7 days of your cleaning,
                we will return to re-treat it at no charge, as described in
                our{" "}
                <a
                  href="/satisfaction-guarantee/"
                  className="font-semibold text-[#1B9FE6] hover:underline"
                >
                  Satisfaction Guarantee
                </a>
                .
              </p>
              <p>
                The guarantee is a re-service guarantee, not a money-back
                guarantee.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="damage-claims" 
        title="Damage Claims" 
        index="10"
      >
        <p>
                If you believe something was damaged during our service,
                contact us within 7 days of the cleaning, with photos if
                possible. We will review every claim in good faith.
              </p>
              <p>
                To the extent permitted by law, our liability for any claim
                related to our services is limited to the amount you paid for
                the service in question.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="photos" 
        title="Photos" 
        index="11"
      >
        <p>
                We may photograph items before and after cleaning to document
                conditions and results. We will only use these photos in our
                portfolio or marketing with your permission.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="website-use" 
        title="Website Use" 
        index="12"
      >
        <p>
                Website content including text, images, and logos belongs to
                IQORA and may not be copied for commercial use without
                permission.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="governing-law" 
        title="Governing Law" 
        index="13"
      >
        <p>
                These Terms are governed by the laws of the State of
                California. Any dispute related to these Terms or our services
                will be handled in the courts located in Los Angeles County,
                California.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="changes-to-these-terms" 
        title="Changes to These Terms" 
        index="14"
      >
        <p>
                We may update these Terms from time to time. Changes will be
                posted on this page with a new "Last updated" date.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="contact-us" 
        title="Contact Us" 
        index="15"
      >
        <p>
                <strong>IQORA Cleaning Services LLC</strong>
                <br />
                North Hollywood, CA 91605
                <br />
                Phone: +1 (559) 824-0198
                <br />
                Email: contact@iqoracleaningservices.com
              </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default TermsOfServicePage;

