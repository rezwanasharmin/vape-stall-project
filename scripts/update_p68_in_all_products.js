const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p68_extracted_data.json', 'utf8'));
const handle = 'yuoto-thanos-5000-puffs-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Yuoto_Thanos_5000_Puffs_50MG_Disposable_Vape_in_UAE.png?v=1784241254');
const bananaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGBananaIce.png?v=1784237652');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGBlueberryIce.png?v=1784237651');
const coconutMelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGCoconutmelon.png?v=1784237652');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGGrapeIce.png?v=1784237656');

const flavorImages = {
  'Banana Ice': bananaIceImg,
  'Blueberry Ice': blueberryIceImg,
  'Coconut melon': coconutMelonImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImage,
  bananaIceImg,
  blueberryIceImg,
  coconutMelonImg,
  grapeIceImg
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
  reviewsCount: 66,
  image: heroImage,
  altImage: bananaIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Yuoto',
  puffs: '5,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #68:', handle);
