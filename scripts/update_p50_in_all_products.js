const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p50_extracted_data.json', 'utf8'));
const handle = 'buy-air-bar-flow-30000-puff-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Air_Bar_Flow_30000_Puff_20mg_Disposable_Vape_in_UAE.png?v=1780209551');
const cantalopeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Airbar30000puffs20mgMtlCantalopeIce.png?v=1777835436');
const clearImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Airbar30000puffs20mgMtlClear.png?v=1777835436');
const coolMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Airbar30000puffs20mgMtlCoolMint.png?v=1777835437');
const frozenWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Airbar30000puffs20mgMtlFrozenWatermelon.png?v=1777835436');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Airbar30000puffs20mgMtlGrapeIce.png?v=1777835436');

const flavorImages = {
  'Cantalope Ice': cantalopeIceImg,
  'Clear': clearImg,
  'Cool Mint': coolMintImg,
  'Frozen Watermelon': frozenWatermelonImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImage,
  cantalopeIceImg,
  clearImg,
  coolMintImg,
  frozenWatermelonImg,
  grapeIceImg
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
  rating: 4.5,
  reviewsCount: 20,
  image: heroImage,
  altImage: cantalopeIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Air Bar',
  puffs: '30,000 Puffs',
  nicotine: '20mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #50:', handle);
