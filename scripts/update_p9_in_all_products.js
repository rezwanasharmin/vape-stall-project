const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p9_extracted_data.json', 'utf8'));
const handle = 'hqd-cuvie-slick-6000-puffs-20mg-uae-vape-stall';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20Mg.webp?v=1792789795');
const blackDragonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgBlackDragon.webp?v=1792789855');
const blueberryRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgBlueberryRaspberry.webp?v=1792789847');
const limePassionFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgLIMEPASSIONFRUIT.webp?v=1792789863');
const lemonCakeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgLEMONCAKE.webp?v=1792789871');

const flavorImages = {
  'Black Dragon': blackDragonImg
};

const galleryImages = [
  heroImage,
  blackDragonImg,
  blueberryRaspberryImg,
  limePassionFruitImg,
  lemonCakeImg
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
  price: 49,
  priceFormatted: 'Dhs. 49.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 57,
  image: heroImage,
  altImage: blackDragonImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'HQD',
  puffs: '6,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #9:', handle);
