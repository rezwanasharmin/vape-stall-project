const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p22_extracted_data.json', 'utf8'));
const handle = 'geek-bar-pce-40k-puffs-50-mg-vape-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GeekBarPCE40000PuffsDisposableVape_result.webp?v=1789919258');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeIce_result_0fd1feb6-58cd-479f-95c3-5b113ee85ed4.webp?v=1789919258');
const passionfruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PassionfruitSourKiwi_result.webp?v=1789919258');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_3dbef0ab-5360-44a7-b2bf-28bddd3a6223.webp?v=1789919258');
const blueRazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazzIce_result_350dc15f-ce78-4c6a-aabd-d5f1487b9d23.webp?v=1789919258');

const flavorImages = {
  'Grape Ice': grapeIceImg,
  'Passionfruit Sour Kiwi': passionfruitImg,
  'Watermelon Ice': watermelonImg,
  'Blue Razz Ice': blueRazzImg
};

const galleryImages = [
  heroImage,
  grapeIceImg,
  passionfruitImg,
  watermelonImg,
  blueRazzImg
];

// Opt1 is QUANTITY TYPE, Opt2 is Flavour
const flavors = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  price: 45,
  priceFormatted: 'Dhs. 45.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 48,
  image: heroImage,
  altImage: grapeIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Geek Bar',
  puffs: '40,000 Puffs',
  nicotine: '50mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #22:', handle);
