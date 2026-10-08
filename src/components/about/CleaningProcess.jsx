import React from 'react';
import { FileText, Calculator, CalendarCheck, Clock, ArrowRight } from 'lucide-react';

export default function CleaningProcess({ onOpenQuote }) {
  const steps = [
    {
      step: '01',
      icon: <FileText className="text-primary" size={26} />,
      title: "Tell Us About the Job",
      desc: "Call, message us on WhatsApp, or fill out the quote form with the basics: rooms, furniture, rugs, or tile, plus any pets or stains. Photos help us give you a more accurate price."
    },
    {
      step: '02',
      icon: <Calculator className="text-primary" size={26} />,
      title: "Get Your Price",
      desc: "We quote using our posted per-room and per-seat rates, then confirm the same total with you before any work begins. No upsells and no surprises."
    },
    {
      step: '03',
      icon: <CalendarCheck className="text-primary" size={26} />,
      title: "We Clean on Your Schedule",
      desc: "Pick a time that works for you, Monday through Friday. Same-day appointments are often available when you call early in the day."
    },
    {
      step: '04',
      icon: <Clock className="text-primary" size={26} />,
      title: "Dry and Back to Normal",
      desc: "Most carpets dry in about 6 to 12 hours, and fans or AC speed that up. If a treated spot returns within 7 days, we come back to re-treat it free."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary via-slate-900 to-slate-950 text-white" data-reveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="badge-tag ">
            <span>How it works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white leading-tight">
            How IQORA Cleaning Works in 4 Simple Steps
          </h2>
        </div>

        {/* 4 Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-reveal-stagger>
          {steps.map((item) => (
            <div 
              key={item.step}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col justify-between group hover:bg-white/10 hover:border-primary/50 transition-all duration-300 relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-13 h-13 rounded-2xl bg-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="w-9 h-9 rounded-full bg-primary text-slate-950 font-heading font-extrabold text-xs flex items-center justify-center">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-white">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Step {item.step} of 04</span>
                <ArrowRight size={14} className="text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-10 text-center">
          <button onClick={onOpenQuote} className="btn-primary-tw">
            <span>Book Your Cleaning</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
