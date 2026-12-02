const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p25_extracted_data.json', 'utf8'));
const handle = 'buy-oxva-xlim-sq-pro-2-pod-vape-kit-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit.webp?v=1794740338');
const brownLeatherImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Brown_Leather.webp?v=1794740354');
const blackLeatherImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Black_Leather.webp?v=1794740368');
const blackCarbonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Black_Carbon.webp?v=1794740380');
const frostMarbleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Frost_Marble.webp?v=1794740396');

const flavorImages = {
  'Brown Leather': brownLeatherImg,
  'Black Leather': blackLeatherImg,
  'Black Carbon': blackCarbonImg,
  'Frost Marble': frostMarbleImg
};

const galleryImages = [
  heroImage,
  brownLeatherImg,
  blackLeatherImg,
  blackCarbonImg,
  frostMarbleImg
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
  price: 125,
  priceFormatted: 'Dhs. 125.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 46,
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
console.log('Successfully updated', filePath, 'for Product #25:', handle);
