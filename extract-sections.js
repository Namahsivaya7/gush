const fs = require('fs');
const path = require('path');

const dir = __dirname;
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const lines = html.split(/\r?\n/);

const sections = [
  { name: '01-hero', start: 40, end: 231 },           // <!-- Hero --> through </section>
  { name: '02-specs', start: 228, end: 297 },
  { name: '03-features', start: 297, end: 382 },
  { name: '04-portfolio', start: 379, end: 456 },
  { name: '05-manufacturing', start: 453, end: 717 },
  { name: '06-testimonials', start: 715, end: 804 },
  { name: '07-resources', start: 801, end: 850 },
  { name: '08-contact', start: 848, end: 939 },
  { name: '09-faq', start: 936, end: 1075 },
  { name: '10-catalogue', start: 1072, end: 1110 },
  { name: '11-applications', start: 1107, end: 1198 }
];

const outDir = path.join(dir, 'sections');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

sections.forEach(({ name, start, end }) => {
  const content = lines.slice(start - 1, end).join('\n').trim();
  fs.writeFileSync(path.join(outDir, name + '.html'), content, 'utf8');
  console.log('Created ' + name + '.html');
});

console.log('Done. 11 section files in sections/');
