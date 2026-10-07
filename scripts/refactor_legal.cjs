const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, '../src/pages');
const pages = [
  'PrivacyPolicyPage.jsx',
  'TermsOfServicePage.jsx',
  'SatisfactionGuaranteePage.jsx',
  'CancellationPolicyPage.jsx',
  'AccessibilityStatementPage.jsx'
];

function convertToId(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

pages.forEach(page => {
  const filePath = path.join(pagesDir, page);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf-8');

  // Regex to extract main parts:
  // We need to extract the title, the last updated date, and the main content <div className="space-y-10...
  const titleMatch = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const dateMatch = content.match(/Last updated:\s*([A-Za-z]+ \d{1,2}, \d{4})/);
  
  const title = titleMatch ? titleMatch[1].trim() : page.replace('Page.jsx', '').replace(/([A-Z])/g, ' $1').trim();
  const date = dateMatch ? dateMatch[1] : '';

  // Extract preamble (content before first <section>)
  const contentStartMatch = content.match(/<div className="[^"]*space-y-10[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>\s*<\/main>/);
  
  if (!contentStartMatch) {
      console.log(`Failed to match content block in ${page}`);
      return;
  }
  
  let innerContent = contentStartMatch[1].trim();

  // Find preamble
  let preamble = '';
  const firstSectionIndex = innerContent.indexOf('<section>');
  if (firstSectionIndex !== -1) {
      preamble = innerContent.substring(0, firstSectionIndex).trim();
  }

  // Find all sections
  const sectionsRegex = /<section>([\s\S]*?)<\/section>/g;
  let match;
  const sections = [];
  
  while ((match = sectionsRegex.exec(innerContent)) !== null) {
      let sectionContent = match[1].trim();
      let headingMatch = sectionContent.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
      
      let heading = '';
      let id = '';
      if (headingMatch) {
          heading = headingMatch[1].replace(/<\/?[^>]+(>|$)/g, "").trim(); // Strip HTML tags if any (like strong)
          
          // If heading is "1. Information We Collect", remove the "1. " part
          heading = heading.replace(/^\d+\.\s*/, '');
          id = convertToId(heading);
          // Remove the h2 from the sectionContent
          sectionContent = sectionContent.replace(headingMatch[0], '').trim();
      }
      
      sections.push({
          id,
          heading,
          content: sectionContent
      });
  }

  // Generate new JSX
  let newJsx = `import React from "react";
import { LegalPageLayout, LegalSectionCard } from "../components/shared/LegalPageLayout";

const ${page.replace('.jsx', '')} = ({ onOpenQuote, onNavigate, currentPage }) => {
  const sections = [
${sections.map(s => `    { id: "${s.id}", title: "${s.heading}" }`).join(',\n')}
  ];

  return (
    <LegalPageLayout
      title="${title}"
      subtitle="Important information about our policies and terms"
      lastUpdated="${date}"
      currentPage={currentPage}
      onOpenQuote={onOpenQuote}
      onNavigate={onNavigate}
      sections={sections}
    >
      {/* Preamble */}
      ${preamble ? `<div className="bg-white dark:bg-dark-card rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 text-[15px] sm:text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
        ${preamble}
      </div>` : ''}

      {/* Sections */}
      ${sections.map((s, idx) => `
      <LegalSectionCard 
        id="${s.id}" 
        title="${s.heading}" 
        index="${String(idx + 1).padStart(2, '0')}"
      >
        ${s.content}
      </LegalSectionCard>`).join('\n')}
    </LegalPageLayout>
  );
};

export default ${page.replace('.jsx', '')};
`;

  fs.writeFileSync(filePath, newJsx, 'utf-8');
  console.log(`Updated ${page}`);
});
