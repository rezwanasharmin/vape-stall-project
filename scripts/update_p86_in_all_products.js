const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p86_extracted_data.json', 'utf8'));
const handle = 'buy-bounce-turbo-60000-puffs-20mg-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE.webp?v=1785252869');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Grape_Ice.webp?v=1785252884');
const kiwiPassionImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Kiwi_Passion_Guava_Ice.webp?v=1785252905');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Watermelon_Ice.webp?v=1785252951');
const blueRazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazz.webp?v=1785252855');

const flavorImages = {
  'Grape Ice': grapeIceImg,
  'Kiwi Passion Guava Ice': kiwiPassionImg,
  'Watermelon Ice': watermelonIceImg,
  'Blue Razz': blueRazzImg
};

const galleryImages = [
  heroImg,
  grapeIceImg,
  kiwiPassionImg,
  watermelonIceImg,
  blueRazzImg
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
  price: 40,
  priceFormatted: 'Dhs. 40.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 78,
  image: heroImg,
  altImage: grapeIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Bounce Turbo',
  puffs: '60,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #86:', handle);
