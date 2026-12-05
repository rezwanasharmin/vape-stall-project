const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p75_extracted_data.json', 'utf8'));
const handle = 'fummo-power-15000-puffs-20mg-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FummoPower15000PuffsDisposableVapeinDubai2.webp?v=1784299002');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Grape.webp?v=1784300286');
const mangoPassionFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Mango_passion_fruit.webp?v=1784300305');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Mixed_berries.webp?v=1784300327');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Double_Apple.webp?v=1784300338');
const freshMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Fresh_Mint.webp?v=1784300354');

const flavorImages = {
  'Grape': grapeImg,
  'Mango Passion Fruit': mangoPassionFruitImg,
  'Mixed Berries': mixedBerriesImg,
  'Double Apple': doubleAppleImg,
  'Fresh Mint': freshMintImg
};

const galleryImages = [
  heroImg,
  grapeImg,
  mangoPassionFruitImg,
  mixedBerriesImg,
  doubleAppleImg,
  freshMintImg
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
  rating: 5.0,
  reviewsCount: 59,
  image: heroImg,
  altImage: grapeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Fummo',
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
console.log('Successfully updated', filePath, 'for Product #75:', handle);
