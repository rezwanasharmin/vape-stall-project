const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p39_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-35000-puffs-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_35000_Puffs_20mg_Disposable_Vape_in_UAE.png?v=1779815936');
const blueRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeBlueRaspberry.png?v=1777816462');
const candyImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeCandy.png?v=1777816462');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeDoubleApple.png?v=1777816462');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeGrapeIce.png?v=1777816462');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeMangoIce.png?v=1777816462');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeMixedBerries.png?v=1777816462');

const flavorImages = {
  'Blue Raspberry': blueRaspberryImg,
  'Candy': candyImg,
  'Double Apple': doubleAppleImg,
  'Grape Ice': grapeIceImg,
  'Mango Ice': mangoIceImg,
  'Mixed Berries Ice': mixedBerriesImg
};

const galleryImages = [
  heroImage,
  blueRaspberryImg,
  candyImg,
  doubleAppleImg,
  grapeIceImg,
  mangoIceImg,
  mixedBerriesImg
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
  price: 50,
  priceFormatted: 'Dhs. 50.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 46,
  image: heroImage,
  altImage: blueRaspberryImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Pod Salt',
  puffs: '35,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #39:', handle);
