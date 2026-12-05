const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p89_extracted_data.json', 'utf8'));
const handle = 'bounce-turbo-20k-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BounceTurbo20KDisposableVape.webp?v=1787005442');
const coolMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Coolmint.webp?v=1787005442');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeIce.webp?v=1787005442');
const blueRazzLemImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazzLemonade.webp?v=1787005442');
const blueberryWmImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blueberrywatermelon.webp?v=1787005442');

const flavorImages = {
  'Cool Mint': coolMintImg,
  'Grape Ice': grapeIceImg,
  'Blue Razz Lemonade': blueRazzLemImg,
  'Blueberry Watermelon': blueberryWmImg
};

const galleryImages = [
  heroImg,
  coolMintImg,
  grapeIceImg,
  blueRazzLemImg,
  blueberryWmImg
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
  price: 35,
  priceFormatted: 'Dhs. 35.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.9,
  reviewsCount: 60,
  image: heroImg,
  altImage: coolMintImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Bounce',
  puffs: '20,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #89:', handle);
