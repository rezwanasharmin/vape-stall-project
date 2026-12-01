const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p11_extracted_data.json', 'utf8'));
const handle = 'buy-vaporesso-xros-5-pod-system-vape';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeinUAE.webp?v=1792940487');
const jadeGreenImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeJadeGreen.webp?v=1792940534');
const oceanBlueImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeOceanBlue.webp?v=1792940509');
const sunsetRedImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeSunsetRed.webp?v=1792940524');
const midnightBlackImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeMidnightBlack.webp?v=1792940545');

const flavorImages = {
  'Jade Green': jadeGreenImg,
  'Blue Silk': oceanBlueImg,
  'Coral Red': sunsetRedImg,
  'Cosmic Black': midnightBlackImg
};

const galleryImages = [
  heroImage,
  jadeGreenImg,
  oceanBlueImg,
  sunsetRedImg,
  midnightBlackImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device'];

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
  price: 115,
  priceFormatted: 'Dhs. 115.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 48,
  image: heroImage,
  altImage: jadeGreenImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Vaporesso',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #11:', handle);
