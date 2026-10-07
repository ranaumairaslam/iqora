const fs = require('fs');
let content = fs.readFileSync('src/pages/AboutPage.jsx', 'utf8');

// The section is:
//         <section className="bg-slate-50 py-10 dark:bg-dark-bg/60" data-reveal>
//           <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 sm:flex-row 
// sm:items-center sm:px-6 lg:px-8">
//             <div>
//               <p className="text-xs font-bold uppercase tracking-wider text-primary">
//                 The people behind the clean
//               </p>
//               <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
//                 Meet Our Team
//               </h2>
//             </div>
//             <button
//               type="button"
//               onClick={() => onNavigate('/our-team')}
//               className="btn-primary-tw w-full sm:w-auto"
//             >
//               <span>Meet Our Team</span>
//               <ArrowRight size={16} />
//             </button>
//           </div>
//         </section>

content = content.replace(/<section className="bg-slate-50 py-10 dark:bg-dark-bg\/60" data-reveal>[\s\S]*?<\/section>/, '');

fs.writeFileSync('src/pages/AboutPage.jsx', content);
