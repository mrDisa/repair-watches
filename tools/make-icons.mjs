// Генерирует PNG-иконки и OG-картинку: node tools/make-icons.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const fav = readFileSync('public/favicon.svg');
await sharp(fav, { density: 400 }).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(fav, { density: 400 }).resize(96, 96).png().toFile('public/favicon-96.png');
await sharp(fav, { density: 400 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
// ICO container with PNG entries for browsers and crawlers requesting /favicon.ico.
const sizes = [32, 48, 96];
const images = await Promise.all(sizes.map((size) => sharp(fav, { density: 400 }).resize(size, size).png().toBuffer()));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const entry = 6 + i * 16;
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[i].length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...images]));
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#151614"/>
<g transform="translate(830 115)" fill="none" stroke="#c7ae7f" stroke-width="10" stroke-linecap="round"><circle cx="200" cy="200" r="190"/><path d="M200 70v135l80 50"/><circle cx="200" cy="200" r="10" fill="#c7ae7f"/></g>
<text x="70" y="250" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="68" fill="#ffffff">Ремонт настенных</text>
<text x="70" y="335" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="68" fill="#ffffff">часов в Ставрополе</text>
<text x="70" y="410" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#a19d93">Мастер Карен · опыт 40 лет</text>
<text x="70" y="520" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="44" fill="#c7ae7f">+7 928 321-37-80</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/img/og.png');
