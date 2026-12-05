const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p48_extracted_data.json', 'utf8'));
const handle = 'buy-flonq-max-s-8000-puffs-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Flonq_Max_S_8000_Puffs_20mg_Disposable_Vape_in_UAE.png?v=1780209984');
const blackberryMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgBlackberryMint.png?v=1777824683');
const cherryPeachLemonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgCherryPeachLemon.png?v=1777824695');
const freshMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgFreshMint.png?v=1777824707');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgGrapeIce.png?v=1777824731');
const kiwiLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgKiwiLime.png?v=1777824772');
const mangoPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgMangoPeach.png?v=1777824802');

const flavorImages = {
  'Blackberry Mint': blackberryMintImg,
  'Cherry Peach Lemon': cherryPeachLemonImg,
  'Fresh Mint': freshMintImg,
  'Grape Ice': grapeIceImg,
  'Kiwi Lime': kiwiLimeImg,
  'Mango Peach': mangoPeachImg
};

const galleryImages = [
  heroImage,
  blackberryMintImg,
  cherryPeachLemonImg,
  freshMintImg,
  grapeIceImg,
  kiwiLimeImg,
  mangoPeachImg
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
  rating: 4.9,
  reviewsCount: 60,
  image: heroImage,
  altImage: blackberryMintImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Flonq',
  puffs: '8,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #48:', handle);
