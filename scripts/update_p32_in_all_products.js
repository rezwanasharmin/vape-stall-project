const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p32_extracted_data.json', 'utf8'));
const handle = 'buy-tugboat-t12000-puff-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MG_165ed604-2387-4ae9-b194-c9a88367aaed.png?v=1777818788');
const cottonCandyImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGCottonCandy.png?v=1777818789');
const doubleAppleShishaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGDoubleAppleShisha.png?v=1777818788');
const guavaBlueRazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGGuavaBlueRazz.png?v=1777818788');
const mangoMelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGMangoMelon.png?v=1777818788');
const purpleRainImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGPurpleRain.png?v=1777818788');
const redEnergyImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGRedEnergy.png?v=1777818788');

const flavorImages = {
  'Cotton Candy': cottonCandyImg,
  'Double Apple Shisha': doubleAppleShishaImg,
  'Guava Blue Razz': guavaBlueRazzImg,
  'Mango Melon': mangoMelonImg,
  'Purple Rain': purpleRainImg,
  'Red Energy': redEnergyImg
};

const galleryImages = [
  heroImage,
  cottonCandyImg,
  doubleAppleShishaImg,
  guavaBlueRazzImg,
  mangoMelonImg,
  purpleRainImg,
  redEnergyImg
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
  rating: 5.0,
  reviewsCount: 50,
  image: heroImage,
  altImage: cottonCandyImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Tugboat',
  puffs: '12,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #32:', handle);
