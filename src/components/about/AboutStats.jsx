import React from 'react';

export default function AboutStats() {
  const stats = [
    { id: 1, value: "5", label: 'Years of hands-on experience' },
    { id: 2, value: "1,000+", label: 'Homes cleaned' },
    { id: 3, value: "4", label: 'Languages spoken' },
    { id: 4, value: "20", label: 'Cities served' }
  ];

  return (
    <section className="py-16 bg-white dark:bg-dark-surface border-y border-slate-200 dark:border-slate-800" data-reveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" data-reveal-stagger>
          {stats.map((stat) => (
            <div key={stat.id} className="space-y-2 text-center sm:text-left">
              <div className="text-4xl sm:text-5xl font-heading font-extrabold text-primary tracking-tight">
                {stat.value}
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
