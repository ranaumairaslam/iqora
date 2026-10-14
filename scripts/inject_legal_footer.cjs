const fs = require('fs');
const file = 'src/components/Footer.jsx';
let content = fs.readFileSync(file, 'utf8');

const legalCol = `
            {/* Col 4: Legal */}
            <div className="space-y-4">
              <h4 className="text-white text-base font-heading font-bold">Legal</h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li><button onClick={() => onNavigate('/privacy-policy')} className="hover:text-primary transition-colors text-left">Privacy Policy</button></li>
                <li><button onClick={() => onNavigate('/terms-of-service')} className="hover:text-primary transition-colors text-left">Terms of Service</button></li>
                <li><button onClick={() => onNavigate('/satisfaction-guarantee')} className="hover:text-primary transition-colors text-left">Satisfaction Guarantee</button></li>
                <li><button onClick={() => onNavigate('/cancellation-policy')} className="hover:text-primary transition-colors text-left">Cancellation Policy</button></li>
                <li><button onClick={() => onNavigate('/accessibility-statement')} className="hover:text-primary transition-colors text-left">Accessibility Statement</button></li>
              </ul>
            </div>
`;

content = content.replace('{/* Col 4: Contact & Hours */}', legalCol + '\n            {/* Col 5: Contact & Hours */}');

fs.writeFileSync(file, content);
