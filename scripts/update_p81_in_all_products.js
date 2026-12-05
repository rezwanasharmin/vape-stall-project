const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p81_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-go-2500-puffs-20mg-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Go_2500_Puffs_20mg_Vape_in_UAE.webp?v=1785094228');
const cantaloupeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Go_2500_Puffs_20mg_Vape_in_UAE_Cantaloupe_Ice.webp?v=1785094279');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Go_2500_Puffs_20mg_Vape_in_UAE_GRAPE.webp?v=1785094302');
const mixedBerriesIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Go_2500_Puffs_20mg_Vape_in_UAE_Mixed_Berries_Ice.webp?v=1785094334');
const orangeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Go_2500_Puffs_20mg_Vape_in_UAE_ORANGE_ICE.webp?v=1785094360');

const flavorImages = {
  'Cantaloupe Ice': cantaloupeIceImg,
  'Grape': grapeImg
};

const galleryImages = [
  heroImg,
  cantaloupeIceImg,
  grapeImg,
  mixedBerriesIceImg,
  orangeIceImg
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
  rating: 4.9,
  reviewsCount: 60,
  image: heroImg,
  altImage: cantaloupeIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Pod Salt',
  puffs: '2,500 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #81:', handle);
