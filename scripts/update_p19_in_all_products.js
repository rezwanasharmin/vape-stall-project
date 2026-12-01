const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p19_extracted_data.json', 'utf8'));
const handle = 'buy-hqd-cuvie-slick-pro-15000-puffs-20mg-in-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs.webp?v=1794670476');
const blackDragonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Black_Dragon.webp?v=1794670514');
const blackIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Black_Ice.webp?v=1794670540');
const cherryPomegranateImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Cherry_Pomegranate.webp?v=1794670593');
const appleGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Apple_Grape.webp?v=1794670610');

const flavorImages = {
  'Black Dragon': blackDragonImg,
  'Black Ice': blackIceImg,
  'Cherry Pomegranate': cherryPomegranateImg,
  'Apple Grape': appleGrapeImg
};

const galleryImages = [
  heroImage,
  blackDragonImg,
  blackIceImg,
  cherryPomegranateImg,
  appleGrapeImg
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
  price: 50,
  priceFormatted: 'Dhs. 50.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 48,
  image: heroImage,
  altImage: blackDragonImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'HQD',
  puffs: '15,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #19:', handle);
