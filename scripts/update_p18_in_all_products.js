const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p18_extracted_data.json', 'utf8'));
const handle = 'buy-oxva-xlim-pro-3-pod-kit-1500mah-in-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh.webp?v=1794667811');
const brownLeatherImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Brown_Leather.webp?v=1794667836');
const pinkSilkImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Pink_Silk.webp?v=1794667870');
const carbonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Carbon.webp?v=1794667895');
const blackLeatherImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Black_Leather.webp?v=1794667914');

const flavorImages = {
  'Brown Leather': brownLeatherImg,
  'Pink Silk': pinkSilkImg,
  'Black Carbon': carbonImg,
  'Pro Carbon': carbonImg,
  'Black Leather': blackLeatherImg
};

const galleryImages = [
  heroImage,
  brownLeatherImg,
  pinkSilkImg,
  carbonImg,
  blackLeatherImg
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
  price: 130,
  priceFormatted: 'Dhs. 130.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 61,
  image: heroImage,
  altImage: brownLeatherImg,
  galleryImages,
  category: 'Pods System',
  brand: 'OXVA',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #18:', handle);
