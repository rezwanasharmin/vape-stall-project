const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p37_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-nexus-3500-puff-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Nexus_3500_puff_20mg_Disposable_Vape_in_UAE.png?v=1779814416');
const blackcurrantRaspberryLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsBlackcurrantRaspberryLemonade.png?v=1777816976');
const kiwiGuavaPassionImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsKiwiGuavaPassion.png?v=1777816976');
const pinkCitrusLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsPinkCitrusLemonade.png?v=1777816976');
const sourBluRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsSourBluRaspberry.png?v=1777816976');
const strawberryEnergyImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsStrawberryEnergy.png?v=1777816976');

const flavorImages = {
  'Blackcurrant Raspberry Lemonade': blackcurrantRaspberryLemonadeImg,
  'Kiwi Guava Passion': kiwiGuavaPassionImg,
  'Pink Citrus Lemonade': pinkCitrusLemonadeImg,
  'Sour Blu Raspberry': sourBluRaspberryImg,
  'Strawberry Energy': strawberryEnergyImg
};

const galleryImages = [
  heroImage,
  blackcurrantRaspberryLemonadeImg,
  kiwiGuavaPassionImg,
  pinkCitrusLemonadeImg,
  sourBluRaspberryImg,
  strawberryEnergyImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device', '10Pack/1Box'];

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
  rating: 4.8,
  reviewsCount: 49,
  image: heroImage,
  altImage: blackcurrantRaspberryLemonadeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Pod Salt',
  puffs: '3,500 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #37:', handle);
