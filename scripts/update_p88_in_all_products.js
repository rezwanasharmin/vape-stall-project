const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p88_extracted_data.json', 'utf8'));
const handle = 'hqd-cuvie-plus-1200-puffs-50mg-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuviePlus1200Puffs_50MG_DisposableVape.png?v=1786988670');
const blueberryRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueberryRaspberry.webp?v=1786988669');
const applePeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ApplePeach.webp?v=1786988669');
const mangoGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MangoGuava.webp?v=1786988669');
const pinaColadaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PinaColada.webp?v=1786988669');

const flavorImages = {
  'Blueberry Raspberry': blueberryRaspberryImg,
  'Apple Peach': applePeachImg,
  'Mango Guava': mangoGuavaImg,
  'Pina Colada': pinaColadaImg
};

const galleryImages = [
  heroImg,
  blueberryRaspberryImg,
  applePeachImg,
  mangoGuavaImg,
  pinaColadaImg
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
  rating: 4.8,
  reviewsCount: 70,
  image: heroImg,
  altImage: blueberryRaspberryImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'HQD',
  puffs: '1,200 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #88:', handle);
