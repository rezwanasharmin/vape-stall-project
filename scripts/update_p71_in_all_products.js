const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p71_extracted_data.json', 'utf8'));
const handle = 'vozol-star-20000-puffs-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const doubleAppleIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgDoubleAppleIce.png?v=1784290853');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgGrapeIce.png?v=1784290855');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgMangoIce.png?v=1784290853');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgBlueRazzIce.png?v=1784290853');

const flavorImages = {
  'Double Apple Ice': doubleAppleIceImg,
  'Grape Ice': grapeIceImg,
  'Mango Ice': mangoIceImg,
  'Blue Razz Ice': blueRazzIceImg
};

const galleryImages = [
  doubleAppleIceImg,
  blueRazzIceImg,
  grapeIceImg,
  mangoIceImg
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
  rating: 5.0,
  reviewsCount: 77,
  image: doubleAppleIceImg,
  altImage: blueRazzIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vozol',
  puffs: '20,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #71:', handle);
