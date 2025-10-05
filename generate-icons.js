import sharp from 'sharp';
import fs from 'fs';

const sizes = [192, 512];
const svgBuffer = fs.readFileSync('./public/icon.svg');

for (const size of sizes) {
  sharp(svgBuffer)
    .resize(size, size)
    .png()
    .toFile(`./public/icon-${size}.png`)
    .then(() => console.log(`Generated icon-${size}.png`))
    .catch(err => console.error(`Error generating icon-${size}.png:`, err));
}
