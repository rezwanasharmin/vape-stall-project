const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p49_extracted_data.json', 'utf8'));
const handle = 'buy-humo-azul-24000-puff-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Humo_Azul_24000_Puff_20mg_Disposable_Vape_in_UAE.png?v=1780209691');
const blackberryDragonfruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlackberryDragonfruit_2c22dadf-0d8c-4c7f-ab4c-ea965a944f4a.png?v=1777831661');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlueRazzIce_a88d36bf-b7bb-443c-9289-ec452451a982.png?v=1777831660');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlueberryIce_e33a769d-4034-44d9-9456-b6928b5f4b9a.png?v=1777831660');
const grapeBerriesIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeGrapeBerriesIce_54dc24c0-9f75-4178-8262-b92b250bd65a.png?v=1777831660');
const melonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeMelonIce_b5eabcc6-9d59-405f-9946-539ccfb74cb3.png?v=1777831660');

const flavorImages = {
  'Blackberry Dragonfruit': blackberryDragonfruitImg,
  'Blue Razz Ice': blueRazzIceImg,
  'Blueberry Ice': blueberryIceImg,
  'Grape Berries Ice': grapeBerriesIceImg,
  'Melon Ice': melonIceImg
};

const galleryImages = [
  heroImage,
  blackberryDragonfruitImg,
  blueRazzIceImg,
  blueberryIceImg,
  grapeBerriesIceImg,
  melonIceImg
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
  price: 135,
  priceFormatted: 'Dhs. 135.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 40,
  image: heroImage,
  altImage: blackberryDragonfruitImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Humo Azul',
  puffs: '24,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #49:', handle);
