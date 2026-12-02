const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p36_extracted_data.json', 'utf8'));
const handle = 'buy-ghost-pro-3500-puff-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Ghost_Pro_3500_Puff_20mg_Disposable_Vape_in_UAE.png?v=1779780874');
const bananaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGBananaIce.png?v=1777823428');
const caramelTobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGCaramelTobacco.png?v=1777823428');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGColaIce.png?v=1777823428');
const mintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGMint.png?v=1777823428');
const strawberryKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGStrawberryKiwi.png?v=1777823428');

const flavorImages = {
  'Banana Ice': bananaIceImg,
  'Caramel Tobacco': caramelTobaccoImg,
  'Cola Ice': colaIceImg,
  'Mint': mintImg,
  'Strawberry Kiwi': strawberryKiwiImg
};

const galleryImages = [
  heroImage,
  bananaIceImg,
  caramelTobaccoImg,
  colaIceImg,
  mintImg,
  strawberryKiwiImg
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
  price: 40,
  priceFormatted: 'Dhs. 40.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.2,
  reviewsCount: 50,
  image: heroImage,
  altImage: bananaIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vapes Bars',
  puffs: '3,500 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #36:', handle);
