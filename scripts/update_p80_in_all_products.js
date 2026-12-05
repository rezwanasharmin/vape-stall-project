const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p80_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-pearl-pro-10000-puffs-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE.webp?v=1785084305');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Lemon_lime.webp?v=1785084319');
const sweetMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Sweet_mint_brust.webp?v=1785084334');
const watermelonStrawberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Watermelon_strawberry.webp?v=1785084372');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Grape_ice.webp?v=1785084384');

const flavorImages = {
  'Lemon Lime': lemonLimeImg,
  'Sweet Mint Brust': sweetMintImg,
  'Watermelon Strawberry': watermelonStrawberryImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImg,
  lemonLimeImg,
  sweetMintImg,
  watermelonStrawberryImg,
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
  price: 45,
  priceFormatted: 'Dhs. 45.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.9,
  reviewsCount: 78,
  image: heroImg,
  altImage: lemonLimeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Pod Salt',
  puffs: '10,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #80:', handle);
