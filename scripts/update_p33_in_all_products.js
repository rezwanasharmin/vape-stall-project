const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p33_extracted_data.json', 'utf8'));
const handle = 'buy-kief-king-35000-puffs-3mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/KiefKing35_000PuffsDisposableVape_e2717685-86b7-4ada-8809-f7edf50dc190.png?v=1777819370');
const colaLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgColaLime.png?v=1777819370');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgGrape.png?v=1777819371');
const gumMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgGumMint.png?v=1777819370');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgLemonLime.png?v=1777819371');
const strawberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgStrawberry.png?v=1777819371');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgWatermelon.png?v=1777819370');

const flavorImages = {
  'Cola Lime': colaLimeImg,
  'Grape': grapeImg,
  'Gum Mint': gumMintImg,
  'Lemon Lime': lemonLimeImg,
  'Strawberry': strawberryImg,
  'Watermelon': watermelonImg
};

const galleryImages = [
  heroImage,
  colaLimeImg,
  grapeImg,
  gumMintImg,
  lemonLimeImg,
  strawberryImg,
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
  price: 49,
  priceFormatted: 'Dhs. 49.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 57,
  image: heroImage,
  altImage: colaLimeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'XTRA',
  puffs: '35,000 Puffs',
  nicotine: '3mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #33:', handle);
