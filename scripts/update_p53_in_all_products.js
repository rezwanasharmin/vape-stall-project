const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p53_extracted_data.json', 'utf8'));
const handle = 'buy-sultan-shisha-100k-puff-2mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Sultan_Shisha_100K_Puff_2mg_Disposable_Vape_in_UAE.png?v=1779896027');
const blueberryRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgBlueberryRaspberry.png?v=1777838371');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgDoubleApple.png?v=1777838371');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgGrape.png?v=1777838371');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgLemonMint.png?v=1777838371');
const peaceIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgPeaceIce.png?v=1777838371');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgWatermelon.png?v=1777838371');

const flavorImages = {
  'Blueberry Raspberry': blueberryRaspberryImg,
  'Double Apple': doubleAppleImg,
  'Grape': grapeImg,
  'Lemon Mint': lemonMintImg,
  'Peace Ice': peaceIceImg,
  'Watermelon': watermelonImg
};

const galleryImages = [
  heroImage,
  blueberryRaspberryImg,
  doubleAppleImg,
  grapeImg,
  lemonMintImg,
  peaceIceImg,
  watermelonImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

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
  price: 65,
  priceFormatted: 'Dhs. 65.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.7,
  reviewsCount: 66,
  image: heroImage,
  altImage: blueberryRaspberryImg,
  galleryImages,
  category: 'Shisha/Hookah Disposable',
  brand: 'XTRA',
  puffs: '100,000 Puffs',
  nicotine: '2mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #53:', handle);
