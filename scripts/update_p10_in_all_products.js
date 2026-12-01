const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p10_extracted_data.json', 'utf8'));
const handle = 'buy-hqd-cuvie-slick-6000-puffs-50mg';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50Mg.webp?v=1792793261');
const blackDragonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgBlackDragon.webp?v=1792793277');
const blueberryRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgBlueberryRaspberry.webp?v=1792793286');
const limePassionFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgLIMEPASSIONFRUIT_result.webp?v=1792793223');
const lemonCakeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgLEMONCAKE.webp?v=1792793295');

const flavorImages = {
  'Black Dragon': blackDragonImg,
  'Blueberry Raspberry': blueberryRaspberryImg,
  'Lime Passion Fruit': limePassionFruitImg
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
  rating: 4.3,
  reviewsCount: 62,
  image: heroImage,
  altImage: blackDragonImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'HQD',
  puffs: '6,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #10:', handle);
