const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p72_extracted_data.json', 'utf8'));
const handle = 'vozol-gear-ice-sweet-50000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEET.webp?v=1784292585');
const blueRazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETBlueRazzIce.webp?v=1784292585');
const cherryColaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETCherryColaflavor.webp?v=1784292585');
const coconutMeltImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETCoconutMeltMagic.webp?v=1784292585');
const cranberryGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETCranberryGrapeJuice.webp?v=1784292585');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETMangoIce.webp?v=1784292585');

const flavorImages = {
  'Blue Razz Ice': blueRazzImg,
  'Cola Cherry': cherryColaImg,
  'Coconut Melt Magic': coconutMeltImg,
  'Cranberry Grape Juice': cranberryGrapeImg,
  'Mango Ice': mangoIceImg
};

const galleryImages = [
  heroImg,
  blueRazzImg,
  cherryColaImg,
  coconutMeltImg,
  cranberryGrapeImg,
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
  price: 47,
  priceFormatted: 'Dhs. 47.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 45,
  image: heroImg,
  altImage: blueRazzImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vozol',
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
console.log('Successfully updated', filePath, 'for Product #72:', handle);
