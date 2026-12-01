const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p15_extracted_data.json', 'utf8'));
const handle = 'vaporesso-eco-one-pro-kit-system-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKit.webp?v=1793973659');
const platinumSilverImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitPlatinumSilver.webp?v=1793973688');
const sapphireBlueImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitSapphireBlue.webp?v=1793973704');
const midnightBlackImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitMidnightBlack.webp?v=1793973715');
const mochaBrownImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitMochaBrown.webp?v=1793973741');

const flavorImages = {
  'Platinum Silver': platinumSilverImg,
  'Sapphire Blue': sapphireBlueImg,
  'Midnight Black': midnightBlackImg,
  'Mocha Brown': mochaBrownImg
};

const galleryImages = [
  heroImage,
  platinumSilverImg,
  sapphireBlueImg,
  midnightBlackImg,
  mochaBrownImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device'];

const filePath = 'src/data/allProducts.ts';
const content = fs.readFileSync(filePath, 'utf8');

const prefix = 'export const allProductsList: Product[] = ';
const startIdx = content.indexOf(prefix);
if (startIdx === -1) {
  console.error('Could not find allProductsList in', filePath);
  process.exit(1);
}

const jsonStr = content.substring(startIdx + prefix.length).trim().replace(/;$/, '');
const products = JSON.parse(jsonStr);

const idx = products.findIndex(p => p.handle === handle);
if (idx === -1) {
  console.error('Product not found in allProductsList:', handle);
  process.exit(1);
}

console.log(`Found ${handle} at index ${idx} (id: ${products[idx].id})`);

products[idx] = {
  ...products[idx],
  name: extracted.product.title,
  price: 100,
  priceFormatted: 'Dhs. 100.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.6,
  reviewsCount: 66,
  image: heroImage,
  altImage: platinumSilverImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Vaporesso',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #15:', handle);
