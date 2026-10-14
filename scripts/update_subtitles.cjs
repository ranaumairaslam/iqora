const fs = require('fs');
const path = require('path');
const subtitles = {
    'PrivacyPolicyPage.jsx': 'How we collect, use, and protect your information',
    'TermsOfServicePage.jsx': 'Rules and guidelines for using our website and services',
    'SatisfactionGuaranteePage.jsx': 'Our commitment to your satisfaction and quality results',
    'CancellationPolicyPage.jsx': 'Guidelines for cancellations, rescheduling, and fees',
    'AccessibilityStatementPage.jsx': 'Our commitment to digital accessibility for all users'
};
for (const [page, subtitle] of Object.entries(subtitles)) {
    const p = path.join('src/pages', page);
    let content = fs.readFileSync(p, 'utf8');
    content = content.replace('subtitle="Important information about our policies and terms"', 'subtitle="' + subtitle + '"');
    fs.writeFileSync(p, content, 'utf8');
}
