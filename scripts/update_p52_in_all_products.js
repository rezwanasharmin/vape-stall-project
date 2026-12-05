const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p52_extracted_data.json', 'utf8'));
const handle = 'buy-ignite-v250-25000-puff-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Ignite_V250_25000_Puff_50mg_Disposable_Vape_in_UAE.png?v=1779896212');
const aloeGrapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgAloeGrapeIce.png?v=1777836580');
const icyMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgIcyMint.png?v=1777836580');
const pineappleKiwiDragonfruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgPineappleKiwiDragonfruit.png?v=1777836580');
const sweetSourPomegranateImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgSweet_SourPomegranate.png?v=1777836580');
const peachMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgPeachMango.png?v=1777836580');

const flavorImages = {
  'Aloe Grape Ice': aloeGrapeIceImg,
  'Icy Mint': icyMintImg,
  'Pineapple Kiwi Dragonfruit': pineappleKiwiDragonfruitImg,
  'Sweet & Sour Pomegranate': sweetSourPomegranateImg,
  'Peach Mango': peachMangoImg
};

const galleryImages = [
  heroImage,
  aloeGrapeIceImg,
  icyMintImg,
  pineappleKiwiDragonfruitImg,
  sweetSourPomegranateImg,
  peachMangoImg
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
  price: 75,
  priceFormatted: 'Dhs. 75.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.9,
  reviewsCount: 56,
  image: heroImage,
  altImage: aloeGrapeIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Ignite',
  puffs: '25,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #52:', handle);
