const fs = require('fs');
let content = fs.readFileSync('src/components/Header.jsx', 'utf8');

content = content.replace(/\{\s*id:\s*'team',\s*label:\s*'Our Team',\s*path:\s*'\/our-team',\s*\},/, '');
content = content.replace(/<button\s*onClick=\{\(\)\s*=>\s*handleNavClick\('\/our-team'\)\}\s*className="text-left py-2 hover:text-primary"\s*>\s*Our Team\s*<\/button>/, '');

fs.writeFileSync('src/components/Header.jsx', content);
