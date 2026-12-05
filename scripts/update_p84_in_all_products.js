const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p84_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-evolve-6000-puffs-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Evolve_6000_puffs_20mg_in_UA.png?v=1785166071');
const iceMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IceMint.png?v=1785165810');
const blueberryMistImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Evolve_6000_puffs_20mg_in_UAE_Blueberry_Mist.png?v=1785166096');
const classicTobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ClassicTobacco.png?v=1785165810');
const coffeeLatteImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Evolve_6000_puffs_20mg_in_UAE_Coffee_Latte.png?v=1785166111');

const flavorImages = {
  'Ice Mint': iceMintImg,
  'Blueberry Mist': blueberryMistImg,
  'Classic Tobacco': classicTobaccoImg,
  'Coffee Latte': coffeeLatteImg
};

const galleryImages = [
  heroImg,
  iceMintImg,
  blueberryMistImg,
  classicTobaccoImg,
  coffeeLatteImg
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
  price: 25,
  priceFormatted: 'Dhs. 25.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 75,
  image: heroImg,
  altImage: iceMintImg,
  galleryImages,
  category: 'Prefilled Pods',
  brand: 'Pod Salt',
  puffs: '6,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #84:', handle);
