const fs = require('fs');
let html = fs.readFileSync('C:/Users/gustavo57145406/Desktop/projeto/index.html', 'utf8');

html = html.replace(
  '.nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }\n  .nav-logo-icon {\n    width: 36px; height: 36px; border-radius: 12px;\n    background: linear-gradient(135deg, #1d1d1f, #434353);\n    color: white; display: flex; align-items: center; justify-content: center;\n    font-weight: 800; font-size: 14px; letter-spacing: -0.5px;\n    box-shadow: 0 4px 10px rgba(0,0,0,0.1);\n  }\n  .nav-logo-text { font-size: 18px; font-weight: 700; color: var(--text-main); letter-spacing: -0.5px; transition: color 0.3s;}',
  '.nav-logo { display: flex; align-items: center; gap: 8px; text-decoration: none; }\n  .nav-logo svg {\n    width: 20px; height: auto;\n    color: var(--text-main);\n    transition: color 0.3s;\n    margin-bottom: 3px;\n  }\n  nav.dark-mode .nav-logo svg { color: var(--text-light); }\n  .nav-logo-text { font-size: 21px; font-weight: 700; color: var(--text-main); letter-spacing: -0.5px; transition: color 0.3s;}'
);

html = html.replace(
  '.footer-brand { max-width: 350px; }\n  .footer-brand h3 { font-size: 18px; font-weight: 800; color: var(--text-main); margin-bottom: 16px; letter-spacing: -0.5px; }\n  .footer-brand p { line-height: 1.6; margin-bottom: 12px; }',
  '.footer-brand { max-width: 350px; }\n  .footer-logo { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; color: var(--text-main); }\n  .footer-logo svg { width: 18px; margin-bottom: 2px; }\n  .footer-logo h3 { font-size: 18px; font-weight: 800; margin: 0; letter-spacing: -0.5px; }\n  .footer-brand p { line-height: 1.6; margin-bottom: 12px; }'
);

html = html.replace(
  '<a href="#" class="nav-logo">\n    <div class="nav-logo-icon">GA</div>\n    <span class="nav-logo-text">GET Apple</span>\n  </a>',
  '<a href="#" class="nav-logo">\n    <svg viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>\n    <span class="nav-logo-text">GET Apple</span>\n  </a>'
);

html = html.replace(
  '<div class="footer-brand">\n      <h3>GET Apple Brasília</h3>\n      <p>A experiência de uma Premium Store com as facilidades que você só encontra aqui.</p>',
  '<div class="footer-brand">\n      <div class="footer-logo">\n        <svg viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>\n        <h3>GET Apple Brasília</h3>\n      </div>\n      <p>A experiência de uma Premium Store com as facilidades que você só encontra aqui.</p>'
);

fs.writeFileSync('C:/Users/gustavo57145406/Desktop/projeto/index.html', html);
console.log('Logo updated.');
