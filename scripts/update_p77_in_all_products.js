const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p77_extracted_data.json', 'utf8'));
const handle = 'fummo-nova-alpha-power-50k-puffs-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FummoNovaAlphaPower50000Puffs.webp?v=1784303547');
const mangoPassionFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/mangopassionfruit.webp?v=1784303547');
const strawberryKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/strawberrykiwi.webp?v=1784303547');
const strawberryMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/strawberrymango.webp?v=1784303547');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/watermelonice.webp?v=1784303547');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/blueberryice.webp?v=1784303547');

const flavorImages = {
  'Mango Passion Fruit': mangoPassionFruitImg,
  'Strawberry Kiwi': strawberryKiwiImg,
  'Strawberry Mango': strawberryMangoImg,
  'Watermelon Ice': watermelonIceImg,
  'Blueberry ice': blueberryIceImg
};

const galleryImages = [
  heroImg,
  mangoPassionFruitImg,
  strawberryKiwiImg,
  strawberryMangoImg,
  watermelonIceImg,
  blueberryIceImg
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
  price: 47,
  priceFormatted: 'Dhs. 47.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 68,
  image: heroImg,
  altImage: mangoPassionFruitImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Fummo',
  puffs: '50,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #77:', handle);
