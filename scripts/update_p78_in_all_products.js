const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p78_extracted_data.json', 'utf8'));
const handle = 'buy-fummo-king-6000-puffs-20mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg.webp?v=1784305099');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Fummo_Grape.webp?v=1784305118');
const mangoPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Mango_Peach.webp?v=1784305139');
const blueberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Blue_berry.webp?v=1784305155');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Double_Apple.webp?v=1784305174');
const freshMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Fresh_Mint.webp?v=1784305210');

const flavorImages = {
  'Grape': grapeImg,
  'Mango Peach': mangoPeachImg,
  'Blueberry': blueberryImg,
  'Double Apple': doubleAppleImg,
  'Fresh Mint': freshMintImg
};

const galleryImages = [
  heroImg,
  grapeImg,
  mangoPeachImg,
  blueberryImg,
  doubleAppleImg,
  freshMintImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device', '10pc/1Box'];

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
  reviewsCount: 76,
  image: heroImg,
  altImage: grapeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Fummo',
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
console.log('Successfully updated', filePath, 'for Product #78:', handle);
