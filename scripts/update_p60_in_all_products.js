const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p60_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-ew9000-prefilled-pod-kit-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_EW9000_Prefilled_Pod_Kit_50mg_in_UAE.png?v=1779879409');
const blueRazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitBLUERAZZ.png?v=1777840454');
const cherryStrazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitCherryStrazz.png?v=1777840454');
const dragonStrawnanaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitDragonStrawnana.png?v=1777840454');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitGRAPE.png?v=1777840454');
const miamiMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitMiamiMint.png?v=1777840454');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitWatermelon.png?v=1777840454');

const flavorImages = {
  'Blue Razz': blueRazzImg,
  'Cherry Strazz': cherryStrazzImg,
  'Dragon Strawnana': dragonStrawnanaImg,
  'Grape': grapeImg,
  'Miami Mint': miamiMintImg,
  'Watermelon': watermelonImg
};

const galleryImages = [
  heroImage,
  blueRazzImg,
  cherryStrazzImg,
  dragonStrawnanaImg,
  grapeImg,
  miamiMintImg,
  watermelonImg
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
  rating: 4.5,
  reviewsCount: 20,
  image: heroImage,
  altImage: blueRazzImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Elf bar',
  puffs: '9,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #60:', handle);
