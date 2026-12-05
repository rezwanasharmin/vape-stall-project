const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p100_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-bar-1200-puffs-20mg-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBar1200PuffsDisposableVAPE_result.webp?v=1789402119');
const raspberryWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RASPBERRYWATERMELON_result_6c606d2a-f561-4138-8470-6eda7d40cb34.webp?v=1789402336');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Strawberryice_result_0ebd11a0-bb67-46c5-8ff5-231726e6f152.webp?v=1789402119');
const cherryPeachRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Cherrypeachraspberry_result.webp?v=1789402119');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GRAPEICE_result_d670b97f-d8f7-4a49-bad9-1c466afaaa4e.webp?v=1789402357');

const flavorImages = {
  'Raspberry Watermelon': raspberryWatermelonImg,
  'Strawberry Ice': strawberryIceImg,
  'Cherry Peach Raspberry': cherryPeachRaspberryImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImg,
  raspberryWatermelonImg,
  strawberryIceImg,
  cherryPeachRaspberryImg,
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
  price: 30,
  priceFormatted: 'Dhs. 30.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 88,
  image: heroImg,
  altImage: raspberryWatermelonImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Nasty',
  puffs: '1,200 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #100:', handle);
