const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p6_extracted_data.json', 'utf8'));
const handle = 'buy-waka-pa25000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Waka_PA25000_Puffs_50mg.webp?v=1792418264');
const twoAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgTWOAPPLE.webp?v=1792418280');
const cappuccinoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgCAPPUCCINO.webp?v=1792418376');
const tripleBerryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgTRIPLEBERRY.webp?v=1792418453');
const vctImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgVCT.webp?v=1792418295');

const flavorImages = {
  'Two Apple': twoAppleImg,
  'Cappuccino': cappuccinoImg,
  'Triple Berry': tripleBerryImg
};

const galleryImages = [
  heroImage,
  twoAppleImg,
  cappuccinoImg,
  tripleBerryImg,
  vctImg
];

// Note: In sheet_Products_(with_variants).csv for Product #6, Opt1 is Quantity Type and Opt2 is Flavors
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
  price: 50,
  priceFormatted: 'Dhs. 50.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 55,
  image: heroImage,
  altImage: twoAppleImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Waka',
  puffs: '25,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #6:', handle);
