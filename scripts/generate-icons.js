// Script to generate PWA icons
// Run with: node scripts/generate-icons.js
// Requires: sharp package (npm install --save-dev sharp)

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Generate icon as PNG using sharp
async function generateIcon(size) {
  const radius = size * 0.2;
  
  // Create SVG with gradient and checkmark
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#9333ea;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" rx="${radius}" fill="url(#grad)"/>
      <path d="M ${size * 0.3} ${size * 0.5} L ${size * 0.45} ${size * 0.65} L ${size * 0.7} ${size * 0.35}" 
            stroke="white" stroke-width="${size * 0.08}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
  
  // Convert SVG to PNG
  const buffer = await sharp(Buffer.from(svg))
    .png()
    .toBuffer();
  
  return buffer;
}

async function main() {
  const publicDir = path.join(__dirname, '..', 'public');
  
  // Ensure public directory exists
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  
  try {
    console.log('Generating PWA icons...');
    
    // Generate 192x192 icon
    console.log('Creating icon-192x192.png...');
    const icon192 = await generateIcon(192);
    fs.writeFileSync(path.join(publicDir, 'icon-192x192.png'), icon192);
    
    // Generate 512x512 icon
    console.log('Creating icon-512x512.png...');
    const icon512 = await generateIcon(512);
    fs.writeFileSync(path.join(publicDir, 'icon-512x512.png'), icon512);
    
    console.log('✅ PWA icons generated successfully!');
    console.log(`📁 Icons saved to: ${publicDir}`);
  } catch (error) {
    console.error('❌ Error generating icons:', error.message);
    console.log('\n💡 Alternative: Open public/icon-generator.html in your browser to generate icons manually.');
    process.exit(1);
  }
}

main();

