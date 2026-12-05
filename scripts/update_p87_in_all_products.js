const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p87_extracted_data.json', 'utf8'));
const handle = 'buy-maskking-ultra-50k-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE.webp?v=1785254271');
const doubleAppleIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Double_Apple_Ice.webp?v=1785254289');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Mango_Ice.webp?v=1785254303');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Strawberry_Ice.webp?v=1785254317');
const cherryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Cherry_Ice.webp?v=1785254332');

const flavorImages = {
  'Double Apple Ice': doubleAppleIceImg,
  'Mango Ice': mangoIceImg,
  'Strawberry Ice': strawberryIceImg,
  'Cherry Ice': cherryIceImg
};

const galleryImages = [
  heroImg,
  doubleAppleIceImg,
  mangoIceImg,
  strawberryIceImg,
  cherryIceImg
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
  rating: 4.9,
  reviewsCount: 77,
  image: heroImg,
  altImage: doubleAppleIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Maskking',
  puffs: '50,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #87:', handle);
