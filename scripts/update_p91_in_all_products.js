const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p91_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-burst-35mg-salt-nicotine-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBurst35mgSaltNicotine_result.webp?v=1789146703');
const passionFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PASSIONFRUIT_result.webp?v=1789206515');
const greenMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GREENMANGO_result.webp?v=1789206515');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WATERMELONICE_result.webp?v=1789206515');
const vanillaTobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VANILLATOBACCO_result.webp?v=1789206515');

const flavorImages = {
  'Passion Fruit': passionFruitImg,
  'Green Mango': greenMangoImg,
  'Watermelon Ice': watermelonIceImg,
  'Vanilla Tobacco': vanillaTobaccoImg
};

const galleryImages = [
  heroImg,
  passionFruitImg,
  greenMangoImg,
  watermelonIceImg,
  vanillaTobaccoImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  price: 35,
  priceFormatted: 'Dhs. 35.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 60,
  image: heroImg,
  altImage: passionFruitImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Nasty',
  nicotine: '35mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes: [],
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #91:', handle);
