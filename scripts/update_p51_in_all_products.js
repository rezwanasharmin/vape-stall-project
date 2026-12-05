const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p51_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-bolt-50000-puff-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Nasty_Bolt_50000_puff_50mg_Disposable_Vape_in_UAE.png?v=1781281456');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgBlueberryIce.png?v=1777835906');
const cherryColaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgCherryCola.png?v=1777835906');
const kiwiPassionfruitGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgKiwiPassionfruitGuava.png?v=1777835906');
const raspberryWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgRaspberryWatermelonflavour.png?v=1777835906');
const strawberryKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgStrawberryKiwi.png?v=1777835906');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgWatermelonIce.png?v=1777835906');

const flavorImages = {
  'Blueberry Ice': blueberryIceImg,
  'Cherry Cola': cherryColaImg,
  'Kiwi Passionfruit Guava': kiwiPassionfruitGuavaImg,
  'Raspberry Watermelon': raspberryWatermelonImg,
  'Strawberry Kiwi': strawberryKiwiImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImage,
  blueberryIceImg,
  cherryColaImg,
  kiwiPassionfruitGuavaImg,
  raspberryWatermelonImg,
  strawberryKiwiImg,
  watermelonIceImg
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
  price: 49,
  priceFormatted: 'Dhs. 49.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.9,
  reviewsCount: 55,
  image: heroImage,
  altImage: blueberryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Nasty',
  puffs: '50,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #51:', handle);
