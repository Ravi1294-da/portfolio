const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/rteja12/Downloads/portfolio/public/sequence';
const files = fs.readdirSync(dir);

async function convert() {
  for (const file of files) {
    if (file.endsWith('.png')) {
      const src = path.join(dir, file);
      const dest = path.join(dir, file.replace('.png', '.webp'));
      console.log(`Converting ${file} to .webp...`);
      await sharp(src)
        .webp({ quality: 75 })
        .toFile(dest);
      fs.unlinkSync(src); // delete original png
    }
  }
  console.log('Finished converting all images!');
}

convert();
