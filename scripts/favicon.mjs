// Genererer favicon-filer fra hussymbolet (samme SVG som src/components/Logo.astro).
// Farver = tokens fra global.css: ink #2a1c12 (valnød) og white #fffaf3 (varm hvid).
import sharp from 'sharp';
import fs from 'node:fs';
const mark = `<path fill-rule="evenodd" d="M150 30 L560 95 L785 370 L350 370 Z M385 255 L425 250 L560 115 L690 275 L670 278 L670 340 L430 340 Z"/><path d="M150 30 L176 44 L42 370 L8 370 Z"/><rect x="380" y="5" width="70" height="80"/><rect x="525" y="205" width="35" height="100"/><rect x="570" y="205" width="35" height="100"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" rx="0" fill="#2a1c12"/><g fill="#fffaf3" transform="translate(46 282) scale(1.16)">${mark}</g></svg>`;
fs.writeFileSync('public/favicon.svg', svg);
await sharp(Buffer.from(svg)).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('favicons skrevet');
