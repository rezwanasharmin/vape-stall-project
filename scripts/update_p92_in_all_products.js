const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p92_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-burst-50mg-salt-nicotine-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBurst50mgSaltNicotine_result.webp?v=1789156703');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/COLAICE_result.webp?v=1789206854');
const berryBombImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BERRYBOMB_result.webp?v=1789206854');
const coffeeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/COFFEE_result.webp?v=1789206854');
const pineappleKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PINEAPPLEKIWI_result.webp?v=1789206854');

const flavorImages = {
  'Cola Ice': colaIceImg,
  'Berry Bomb': berryBombImg,
  'Coffee': coffeeImg,
  'Pineapple Kiwi': pineappleKiwiImg
};

const galleryImages = [
  heroImg,
  colaIceImg,
  berryBombImg,
  coffeeImg,
  pineappleKiwiImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  rating: 4.7,
  reviewsCount: 71,
  image: heroImg,
  altImage: colaIceImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Nasty',
  nicotine: '50mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes: [],
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #92:', handle);
