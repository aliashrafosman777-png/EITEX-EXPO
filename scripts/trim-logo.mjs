import sharp from 'sharp';

const input = 'D:/Tourism Exhibition/website/public/assets/eitex-logo-transparent.png';
const output = 'D:/Tourism Exhibition/website/public/assets/eitex-logo-transparent-trimmed.png';

await sharp(input)
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 })
  .extend({
    top: 18,
    right: 18,
    bottom: 18,
    left: 18,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile(output);

const metadata = await sharp(output).metadata();
console.log(JSON.stringify({ output, width: metadata.width, height: metadata.height, hasAlpha: metadata.hasAlpha }));
