const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p76_extracted_data.json', 'utf8'));
const handle = 'fummo-magnum-8000-puffs-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FUMMOMagnum8000PuffsDisposableVape2.webp?v=1784301783');
const blackMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FUMMO_Magnum_8000_Black_Mint.webp?v=1784301984');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FUMMO_Magnum_8000_Blueberry_Ice.webp?v=1784302020');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FUMMO_Magnum_8000_Mixed_Berries.webp?v=1784301970');
const cherryColaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FUMMO_Magnum_8000_Cherry_Cola.webp?v=1784301997');
const blackcurrantImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FUMMO_Magnum_8000_Blackcurrant_Cranberry.webp?v=1784302035');

const flavorImages = {
  'Black Mint': blackMintImg,
  'Blueberry ice': blueberryIceImg,
  'Mixed Berries': mixedBerriesImg,
  'Cherry Cola': cherryColaImg
};

const galleryImages = [
  heroImg,
  blackMintImg,
  blueberryIceImg,
  mixedBerriesImg,
  cherryColaImg,
  blackcurrantImg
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
  price: 39,
  priceFormatted: 'Dhs. 39.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 55,
  image: heroImg,
  altImage: blackMintImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Fummo',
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
console.log('Successfully updated', filePath, 'for Product #76:', handle);
