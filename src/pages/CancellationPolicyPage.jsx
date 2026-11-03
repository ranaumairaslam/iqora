import React from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const CancellationPolicyPage = ({ onOpenQuote, onNavigate, currentPage }) => {
  const sections = [
    { id: "free-rescheduling-and-cancellation", title: "Free Rescheduling and Cancellation" },
    { id: "late-cancellations", title: "Late Cancellations" },
    { id: "same-day-bookings", title: "Same-Day Bookings" },
    { id: "no-access-at-arrival", title: "No Access at Arrival" },
    { id: "if-we-need-to-reschedule", title: "If We Need to Reschedule" },
    { id: "how-to-cancel-or-reschedule", title: "How to Cancel or Reschedule" }
  ];

  return (
    <LegalPageLayout
      title="Cancellation & Rescheduling Policy"
      subtitle="Guidelines for cancellations, rescheduling, and fees"
      lastUpdated="October 5, 2026"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      {/* Preamble */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        <p>
              Plans change, and we understand that. This policy keeps things
              simple and fair for you and for other customers waiting for an
              appointment.
            </p>
      </div>

      {/* Sections */}
      
      <LegalSectionCard 
        id="free-rescheduling-and-cancellation" 
        title="Free Rescheduling and Cancellation" 
        index="01"
      >
        <p>
                You can reschedule or cancel your appointment{" "}
                <strong>free of charge</strong> with at least{" "}
                <strong>24 hours' notice</strong> before your scheduled time.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="late-cancellations" 
        title="Late Cancellations" 
        index="02"
      >
        <p>
                If you cancel or reschedule with less than 24 hours' notice, a{" "}
                <strong>$25 late cancellation fee</strong> may apply.
              </p>

              <p>
                We waive this fee for genuine emergencies, such as illness or
                a family emergency. Just let us know as soon as you can.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="same-day-bookings" 
        title="Same-Day Bookings" 
        index="03"
      >
        <p>
                If you book a same-day appointment, you can cancel free of
                charge as long as you let us know before we leave for your
                address.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="no-access-at-arrival" 
        title="No Access at Arrival" 
        index="04"
      >
        <p>
                If we arrive at the scheduled time and can't access your home,
                we'll try to reach you by phone. If we can't start within 15
                minutes, the visit may be treated as a late cancellation and
                the $25 fee may apply.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="if-we-need-to-reschedule" 
        title="If We Need to Reschedule" 
        index="05"
      >
        <p>
                Occasionally, we may need to reschedule because of illness,
                equipment problems, traffic emergencies, or safety concerns.
                If that happens, we'll contact you as early as possible.
              </p>

              <p>
                You'll never be charged a fee when IQORA needs to reschedule.
              </p>
      </LegalSectionCard>

      <LegalSectionCard 
        id="how-to-cancel-or-reschedule" 
        title="How to Cancel or Reschedule" 
        index="06"
      >
        <ul>
                <li>
                  <strong>Phone or WhatsApp:</strong> +1 (559) 824-0198
                </li>
                <li>
                  <strong>Email:</strong> contact@iqoracleaningservices.com
                </li>
              </ul>

              <p>
                Monday–Friday, 9 AM–5 PM.
              </p>

              <p>
                Messages sent outside business hours are counted from the time
                they're received.
              </p>

              <p>
                For anything else about bookings and payments, see our{" "}
                <a
                  href="/terms-of-service/"
                  className="font-semibold text-[#1B9FE6] hover:underline"
                >
                  Terms of Service
                </a>
                .
              </p>
      </LegalSectionCard>
    </LegalPageLayout>
  );
};

export default CancellationPolicyPage;

