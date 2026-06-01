const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\navya\\.gemini\\antigravity\\brain\\3a6f7cfd-7368-466c-8c73-db0b7c6b37e5';
const destDir = path.join(__dirname, 'public', 'assets', 'images');

// Ensure destination directory exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Map of target filenames to search patterns in the brain folder
const fileMappings = {
  'face_serum.png': /face_serum_\d+\.png/,
  'skin_care.png': /skin_care_\d+\.png/,
  'sunscreen.png': /sunscreen_\d+\.png/,
  'hair_care.png': /hair_care_\d+\.png/,
  // Re-use images for other products to keep them looking beautiful
  'anti_acne.png': /face_serum_\d+\.png/,
  'night_cream.png': /skin_care_\d+\.png/,
  'face_wash.png': /hair_care_\d+\.png/,
  'herbal_beauty.png': /hair_care_\d+\.png/
};

try {
  const files = fs.readdirSync(srcDir);
  
  for (const [destName, regex] of Object.entries(fileMappings)) {
    const matchedFile = files.find(f => regex.test(f));
    if (matchedFile) {
      const srcPath = path.join(srcDir, matchedFile);
      const destPath = path.join(destDir, destName);
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied ${matchedFile} -> ${destName}`);
    } else {
      console.log(`No match found for pattern ${regex}`);
    }
  }
} catch (error) {
  console.error('Error during asset copy:', error);
}
