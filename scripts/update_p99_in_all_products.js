const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p99_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-bar-8500-puffs-20mg-disposable-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBar8500PuffsDisposableVape20mg_result.webp?v=1789397908');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAE_STRAWBERRYICE.webp?v=1791039756');
const berryGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAEberry_grape_result.webp?v=1791039765');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAE_BLUERAZZICE_result.webp?v=1791039773');
const passionFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAE_PASSIONFRUIT_result.webp?v=1791039789');

const flavorImages = {
  'Strawberry Ice': strawberryIceImg,
  'Berry & Grape': berryGrapeImg
};

const galleryImages = [
  heroImg,
  strawberryIceImg,
  berryGrapeImg,
  blueRazzIceImg,
  passionFruitImg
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
  price: 40,
  priceFormatted: 'Dhs. 40.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 80,
  image: heroImg,
  altImage: strawberryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Nasty',
  puffs: '8,500 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #99:', handle);
