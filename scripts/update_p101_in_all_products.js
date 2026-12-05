const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p101_extracted_data.json', 'utf8'));
const handle = 'buy-vozol-salt-prime-30ml-salt-nicotine';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolSaltPrimeSaltNicVapeJuice_result.webp?v=1789422391');
const mintIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MintIce_result.webp?v=1789422392');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeIce_result.webp?v=1789422391');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueberryIce_result_15de3c6a-1999-4258-8d9c-afbe8d8fd4e8.webp?v=1789422391');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_96065c63-d88e-4ab8-9c3d-ac4032888a64.webp?v=1789422391');

const flavorImages = {
  'Mint Ice': mintIceImg,
  'Grape Ice': grapeIceImg,
  'Blueberry Ice': blueberryIceImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImg,
  mintIceImg,
  grapeIceImg,
  blueberryIceImg,
  watermelonIceImg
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
  reviewsCount: 80,
  image: heroImg,
  altImage: mintIceImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Vozol',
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
console.log('Successfully updated', filePath, 'for Product #101:', handle);
