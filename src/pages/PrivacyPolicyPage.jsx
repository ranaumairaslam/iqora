import React, { useEffect } from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const PAGE_TITLE = "Privacy Policy | IQORA Cleaning Services";
const PAGE_DESCRIPTION =
  "How IQORA Cleaning Services collects, uses, and protects your personal information when you visit our website, request a quote, or book a cleaning.";

const PrivacyPolicyPage = ({ onOpenQuote, onNavigate, currentPage }) => {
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
    { id: "contact-us", title: "Contact Us" },
  ];

  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your personal information"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
          IQORA Cleaning Services LLC ("IQORA," "we," "us," or "our") respects
          your privacy. This Privacy Policy explains what personal information
          we collect when you visit iqoracleaningservices.com, request a quote,
          or book a cleaning, how we use it, and the choices you have. It
          applies to information collected through our website and through
          phone, WhatsApp, text, and email communications with us.
        </p>
      </div>

      <LegalSectionCard
        id="information-we-collect"
        title="Information We Collect"
        index="01"
      >
        <p>
          <strong>Information you give us.</strong> When you request a quote,
          book a service, or contact us, we may collect your name, phone number,
          email address, service address or city, details about the items you
          want cleaned, photos you send us, special instructions such as gate
          codes or parking notes, and any other information you choose to share.
        </p>

        <p>
          <strong>Information collected automatically.</strong> When you visit
          our website, we may automatically collect basic technical information,
          including your IP address, browser type, device type, pages visited,
          time spent on pages, and the website that referred you. This
          information is collected through standard server logs and, if used,
          analytics tools and cookies.
        </p>

        <p>
          <strong>Payment information.</strong> When you pay by card, Zelle, or
          Venmo, the payment is processed by the payment provider. We don't
          store full card numbers on our systems.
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
          <li>
            Contact you about your booking by phone, text, WhatsApp, or email
          </li>
          <li>Process payments and keep records of completed services</li>
          <li>
            Handle satisfaction guarantee requests and resolve service issues
          </li>
          <li>Improve our website and services</li>
          <li>
            Send occasional emails with cleaning tips or offers, only if you
            sign up, and you can unsubscribe at any time
          </li>
          <li>Comply with legal obligations and protect our rights</li>
        </ul>
      </LegalSectionCard>

      <LegalSectionCard
        id="how-we-share-your-information"
        title="How We Share Your Information"
        index="03"
      >
        <p>
          We do not sell your personal information. We share information only in
          these situations:
        </p>

        <ul>
          <li>
            <strong>Service providers</strong> who help us run the business,
            such as website hosting, form and email tools, scheduling software,
            payment processors, and analytics providers. They may use your
            information only to provide services to us.
          </li>
          <li>
            <strong>Legal requirements,</strong> when required by law, court
            order, or government request, or to protect the safety, rights, or
            property of IQORA, our customers, or others.
          </li>
          <li>
            <strong>Business transfers,</strong> if IQORA is sold or merged, in
            which case your information may transfer to the new owner under the
            same protections.
          </li>
        </ul>

        <p>
          We do not share your personal information with third parties for their
          own direct marketing purposes.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="cookies-and-analytics"
        title="Cookies and Analytics"
        index="04"
      >
        <p>
          Our website may use cookies and similar technologies to understand how
          visitors use the site and to improve it. You can set your browser to
          refuse or delete cookies; the website will still work, though some
          features may not function as intended.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="do-not-track-signals"
        title="Do Not Track Signals"
        index="05"
      >
        <p>
          Some browsers offer a "Do Not Track" setting. There is currently no
          uniform standard for how websites should respond to these signals, so
          our website does not change its behavior in response to them.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="photos-and-customer-content"
        title="Photos and Customer Content"
        index="06"
      >
        <p>
          Photos you send us for quotes are used only to assess your job and
          prepare a price. We will only use photos of your home or belongings in
          our portfolio or marketing with your permission, and we never show
          house numbers, faces, family photos, or anything that could identify
          your home.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="how-long-we-keep-information"
        title="How Long We Keep Information"
        index="07"
      >
        <p>
          We keep personal information only as long as needed to provide our
          services, maintain business and tax records, handle guarantee
          requests, and meet legal obligations. Information we no longer need is
          deleted or anonymized.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="how-we-protect-information"
        title="How We Protect Information"
        index="08"
      >
        <p>
          We use reasonable administrative and technical measures to protect
          your information. No method of storing or transmitting information
          online is completely secure, so we cannot guarantee absolute security.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="children-s-privacy"
        title="Children's Privacy"
        index="09"
      >
        <p>
          Our website and services are intended for adults. We do not knowingly
          collect personal information from children under 13. If you believe a
          child has provided us with personal information, contact us and we
          will delete it.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="your-choices-and-rights"
        title="Your Choices and Rights"
        index="10"
      >
        <p>You may contact us at any time to:</p>

        <ul>
          <li>Ask what personal information we hold about you</li>
          <li>Correct inaccurate information</li>
          <li>
            Request that we delete your information, subject to records we must
            keep by law
          </li>
          <li>
            Unsubscribe from marketing emails using the link in any email or by
            contacting us
          </li>
        </ul>

        <p>
          California residents may also request information about any disclosure
          of personal information to third parties for their direct marketing
          purposes. As stated above, we do not make such disclosures.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="links-to-other-websites"
        title="Links to Other Websites"
        index="11"
      >
        <p>
          Our website may link to other sites, such as Google, WhatsApp, or
          social media platforms. We are not responsible for the privacy
          practices of those websites, and we encourage you to review their
          policies.
        </p>
      </LegalSectionCard>

      <LegalSectionCard
        id="changes-to-this-policy"
        title="Changes to This Policy"
        index="12"
      >
        <p>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with a new "Last updated" date. Continued use of
          our website after changes means you accept the updated policy.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="contact-us" title="Contact Us" index="13">
        <p>
          For questions or requests about this Privacy Policy, contact:
        </p>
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

export default PrivacyPolicyPage;
