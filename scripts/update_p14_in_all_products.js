const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p14_extracted_data.json', 'utf8'));
const handle = 'buy-vaporesso-xros-6-mini-pod-kit-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros6MiniPodKit.webp?v=1793021145');
const plumeBlueImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Plume_Blue.webp?v=1793021159');
const titaniumBlackImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Titanium_Black.webp?v=1793021183');
const titaniumSilverImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Titanium_Silver.webp?v=1793021195');
const brownImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Brown.webp?v=1793021207');

const flavorImages = {
  'Plume Blue': plumeBlueImg,
  'Titanium Black': titaniumBlackImg,
  'Titanium Silver': titaniumSilverImg,
  'Brown': brownImg
};

const galleryImages = [
  heroImage,
  plumeBlueImg,
  titaniumBlackImg,
  titaniumSilverImg,
  brownImg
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
  price: 99,
  priceFormatted: 'Dhs. 99.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 45,
  image: heroImage,
  altImage: plumeBlueImg,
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
console.log('Successfully updated', filePath, 'for Product #14:', handle);
