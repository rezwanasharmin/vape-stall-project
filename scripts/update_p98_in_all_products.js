const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p98_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-juice-60ml-3mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyE-liquid60ml3MG_BestVapeE-juice_result.webp?v=1789394704');
const grapeMixedImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grape_amp_MixedBerries_result.webp?v=1789394704');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelinice_result.webp?v=1789394704');
const strawberryKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/StrawberryKiwi_result_77418877-5824-45f9-9ca2-e9dbafd0c255.webp?v=1789394704');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mangoice_result.webp?v=1789394704');

const flavorImages = {
  'Grape & Mixed Berries': grapeMixedImg,
  'Watermelon Ice': watermelonIceImg,
  'Strawberry Kiwi': strawberryKiwiImg,
  'Mango Ice': mangoIceImg
};

const galleryImages = [
  heroImg,
  grapeMixedImg,
  watermelonIceImg,
  strawberryKiwiImg,
  mangoIceImg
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
  price: 40,
  priceFormatted: 'Dhs. 40.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 66,
  image: heroImg,
  altImage: grapeMixedImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Nasty',
  nicotine: '3mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes: [],
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #98:', handle);
