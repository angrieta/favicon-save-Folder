// Optional offline rebuild after updating GDWEB previews. Requires the sharp package.
import fs from 'node:fs';
import crypto from 'node:crypto';
import sharp from 'sharp';
const rows=JSON.parse(fs.readFileSync('gdweb-static.json'));
const files=[...new Set(rows.flatMap(row=>row.assets.map(a=>a.preview_path)).filter(Boolean))].sort();
const index={};
for (const file of files) {
  const buffer=fs.readFileSync(file);
  const pixel=await sharp(buffer).flatten({background:'white'}).resize(9,8,{fit:'fill'}).toColourspace('srgb').raw().toBuffer();
  const sha=crypto.createHash('sha256').update(buffer).digest('hex');
  // Store quantized RGB blocks for comparing composition in the browser.
  index[file]=[sha,Buffer.from(pixel.map(v=>Math.round(v/17)*17)).toString('base64')];
}
fs.writeFileSync('preview-index.json', JSON.stringify(index));
console.log('Indexed GDWEB previews',files.length);
