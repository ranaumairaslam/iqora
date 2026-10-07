const fs = require('fs');
let content = fs.readFileSync('src/components/Header.jsx', 'utf8');

// Replace 1: The menu item array
content = content.replace(`
      {
        id: 'team',
        label: 'Our Team',
        path: '/our-team',
      },`, '');

// Replace 2: Mobile menu button
content = content.replace(`
                <button
                  onClick={() => handleNavClick('/our-team')}
                  className="text-left py-2 hover:text-primary"
                >
                  Our Team
                </button>`, '');

fs.writeFileSync('src/components/Header.jsx', content);
