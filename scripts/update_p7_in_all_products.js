const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p7_extracted_data.json', 'utf8'));
const handle = 'waka-ice-blast-50000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mg.webp?v=1792445179');
const strawberryBananaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgSTRAWBERRYBANANA.webp?v=1792445189');
const strawberryWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgStrawberryWatermelon.webp?v=1792445199');
const darkCherryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgDARKCHERRY.webp?v=1792445212');
const mangoPeachWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgMANGOPEACHWATERMELON.webp?v=1792445221');

const flavorImages = {
  'Strawberry Banana': strawberryBananaImg,
  'Strawberry Watermelon': strawberryWatermelonImg,
  'Dark Cherry': darkCherryImg,
  'Mango Peach Watermelon': mangoPeachWatermelonImg
};

const galleryImages = [
  heroImage,
  strawberryBananaImg,
  strawberryWatermelonImg,
  darkCherryImg,
  mangoPeachWatermelonImg
];

// Opt1 is Quantity Type, Opt2 is Flavors
const flavors = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  price: 55,
  priceFormatted: 'Dhs. 55.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.5,
  reviewsCount: 38,
  image: heroImage,
  altImage: strawberryBananaImg,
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
console.log('Successfully updated', filePath, 'for Product #7:', handle);
