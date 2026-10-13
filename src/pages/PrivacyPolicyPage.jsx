import React from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const PrivacyPolicyPage = ({ onOpenQuote, onNavigate, currentPage }) => {
  const sections = [
    { id: "information-we-collect", title: "Information We Collect" },
    { id: "how-we-use-your-information", title: "How We Use Your Information" },
    { id: "how-we-share-your-information", title: "How We Share Your Information" },
    { id: "cookies-and-analytics", title: "Cookies and Analytics" },
    { id: "do-not-track-signals", title: "Do Not Track Signals" },
    { id: "photos-and-customer-content", title: "Photos and Customer Content" },
    { id: "how-long-we-keep-information", title: "How Long We Keep Information" },
    { id: "how-we-protect-information", title: "How We Protect Information" },
    { id: "children-s-privacy", title: "Children's Privacy" },
    { id: "your-choices-and-rights", title: "Your Choices and Rights" },
    { id: "links-to-other-websites", title: "Links to Other Websites" },
    { id: "changes-to-this-policy", title: "Changes to This Policy" },
    { id: "contact-us", title: "Contact Us" }
  ];

  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your information"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      {/* Preamble */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
              IQORA Cleaning Services LLC ("IQORA," "we," "us," or "our")
              respects your privacy. This Privacy Policy explains what
              personal information we collect when you visit
              iqoracleaningservices.com, request a quote, or book a cleaning,
              how we use it, and the choices you have. It applies to
              information collected through our website and through phone,
              WhatsApp, text, and email communications with us.
            </p>
      </div>

      {/* Sections */}
      
      <LegalSectionCard 
        id="information-we-collect" 
        title="Information We Collect" 
        index="01"
      >
        <p>
                <strong>Information you give us.</strong> When you request a
                quote, book a service, or contact us, we may collect your
                name, phone number, email address, service address or city,
                details about the items you want cleaned, photos you send us,
                special instructions such as gate codes or parking notes, and
                any other information you choose to share.
              </p>

              <p>
                <strong>Information collected automatically.</strong> When
                you visit our website, we may automatically collect basic
                technical information, including your IP address, browser
                type, device type, pages visited, time spent on pages, and
                the website that referred you.
              </p>

              <p>
                <strong>Payment information.</strong> When you pay by card,
                Zelle, or Venmo, the payment is processed by the payment
                provider. We don't store full card numbers on our systems.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="how-we-use-your-information" 
        title="How We Use Your Information" 
        index="02"
      >
        <p>We use your information to:</p>

              <ul>
                <li>Respond to quote requests and questions</li>
                <li>Schedule, confirm, and carry out cleaning appointments</li>
                <li>Contact you about your booking</li>
                <li>Process payments and keep records of completed services</li>
                <li>Handle satisfaction guarantee requests</li>
                <li>Improve our website and services</li>
                <li>Send occasional emails if you sign up</li>
                <li>Comply with legal obligations and protect our rights</li>
              </ul>
      </LegalSectionCard>

      <LegalSectionCard 
        id="how-we-share-your-information" 
        title="How We Share Your Information" 
        index="03"
      >
        <p>
                <strong>We do not sell your personal information.</strong>
                We share information only when necessary to operate our
                business or comply with legal requirements.
              </p>

              <ul>
                <li>
                  Service providers such as hosting, forms, scheduling,
                  payment, and analytics providers.
                </li>
                <li>
                  Government authorities or legal parties when required by
                  law.
                </li>
                <li>
                  A new owner if IQORA is sold or merged.
                </li>
              </ul>

              <p>
                We do not share your personal information with third parties
                for their own direct marketing purposes.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="cookies-and-analytics" 
        title="Cookies and Analytics" 
        index="04"
      >
        <p>
                Our website may use cookies and similar technologies to
                understand how visitors use the site and improve it. You can
                set your browser to refuse or delete cookies.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="do-not-track-signals" 
        title="Do Not Track Signals" 
        index="05"
      >
        <p>
                Some browsers offer a "Do Not Track" setting. There is
                currently no uniform standard for how websites should respond
                to these signals.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="photos-and-customer-content" 
        title="Photos and Customer Content" 
        index="06"
      >
        <p>
                Photos you send us for quotes are used to assess your job and
                prepare a price. We will only use photos of your home or
                belongings in our portfolio or marketing with your permission.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="how-long-we-keep-information" 
        title="How Long We Keep Information" 
        index="07"
      >
        <p>
                We keep personal information only as long as needed to provide
                our services, maintain business and tax records, handle
                guarantee requests, and meet legal obligations.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="how-we-protect-information" 
        title="How We Protect Information" 
        index="08"
      >
        <p>
                We use reasonable administrative and technical measures to
                protect your information. No method of storing or transmitting
                information online is completely secure.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="children-s-privacy" 
        title="Children's Privacy" 
        index="09"
      >
        <p>
                Our website and services are intended for adults. We do not
                knowingly collect personal information from children under 13.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="your-choices-and-rights" 
        title="Your Choices and Rights" 
        index="10"
      >
        <p>You may contact us to:</p>

              <ul>
                <li>Ask what personal information we hold about you</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information, where permitted</li>
                <li>Unsubscribe from marketing emails</li>
              </ul>

              <p>
                California residents may also request information about
                disclosures of personal information to third parties for
                direct marketing purposes. We do not make such disclosures.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="links-to-other-websites" 
        title="Links to Other Websites" 
        index="11"
      >
        <p>
                Our website may link to other websites such as Google,
                WhatsApp, or social media platforms. We are not responsible
                for their privacy practices.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="changes-to-this-policy" 
        title="Changes to This Policy" 
        index="12"
      >
        <p>
                We may update this Privacy Policy from time to time. Changes
                will be posted on this page with a new "Last updated" date.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="contact-us" 
        title="Contact Us" 
        index="13"
      >
        <p>
                <strong>IQORA Cleaning Services LLC</strong>
                <br />
                North Hollywood, CA 91605
                <br />
                Phone: +1 (323) 916-8039
                <br />
                Email: contact@iqoracleaningservices.com
              </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default PrivacyPolicyPage;

