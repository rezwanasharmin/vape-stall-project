const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p47_extracted_data.json', 'utf8'));
const handle = 'buy-waka-blade-50000-puffs-50mg-nicotine-adjustable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Waka_Blade_50000_puffs_50mg_Nicotine_Adjustable_vape_in_UAE.png?v=1780219467');
const bananaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgBananaIce.png?v=1777824065');
const cranberryCherryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgCranberryCherry.png?v=1777824081');
const darkCherryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgDarkCherry.png?v=1777824099');
const pistachiosDelightImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgPistachiosDelight.png?v=1777824050');
const sakuraGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgSakuraGrape.png?v=1777824130');
const strawberryMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgSTRAWBERRYMANGO.png?v=1777824146');

const flavorImages = {
  'Banana Ice': bananaIceImg,
  'Cranberry Cherry': cranberryCherryImg,
  'Dark Cherry': darkCherryImg,
  'Pistachios Delight': pistachiosDelightImg,
  'Sakura Grape': sakuraGrapeImg
};

const galleryImages = [
  heroImage,
  bananaIceImg,
  cranberryCherryImg,
  darkCherryImg,
  pistachiosDelightImg,
  sakuraGrapeImg,
  strawberryMangoImg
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
  price: 50,
  priceFormatted: 'Dhs. 50.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.6,
  reviewsCount: 60,
  image: heroImage,
  altImage: bananaIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Waka',
  puffs: '50,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #47:', handle);
