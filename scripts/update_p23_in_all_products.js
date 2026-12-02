const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p23_extracted_data.json', 'utf8'));
const handle = 'buy-relx-pod-pro-pods-18mg-nicotine-in-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine.webp?v=1794677295');
const blueberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_BLUEBERRY.webp?v=1794677315');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_GRAPE.webp?v=1794677328');
const lushTobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_LUSH_TOBACCO.webp?v=1794677352');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_WATERMELON.webp?v=1794677439');

const flavorImages = {
  'Blueberry': blueberryImg,
  'Grape': grapeImg,
  'Lush Tobacco': lushTobaccoImg,
  'Watermelon': watermelonImg
};

const galleryImages = [
  heroImage,
  blueberryImg,
  grapeImg,
  lushTobaccoImg,
  watermelonImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Pack'];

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
  rating: 5.0,
  reviewsCount: 66,
  image: heroImage,
  altImage: blueberryImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Relx',
  nicotine: '18mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #23:', handle);
