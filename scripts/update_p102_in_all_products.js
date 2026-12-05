const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p102_extracted_data.json', 'utf8'));
const handle = 'buy-vozol-star-35000-puffs-50mg-vape';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar35000Puffs50mgDisposableVape.webp?v=1789484023');
const juicyPeachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Juicypeachice.webp?v=1789484023');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelonice_aa6c7340-ac99-48cb-b3e8-6fa03fc36a29.webp?v=1789484023');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Bluerazzice.webp?v=1789484023');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grapeice_85230cde-3006-4687-b91d-5d7f1aa5025c.webp?v=1789484023');

const flavorImages = {
  'Juicy Peach Ice': juicyPeachIceImg,
  'Watermelon Ice': watermelonIceImg,
  'Blue Razz Ice / Bluerazz Ice': blueRazzIceImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImg,
  juicyPeachIceImg,
  watermelonIceImg,
  blueRazzIceImg,
  grapeIceImg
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
  reviewsCount: 70,
  image: heroImg,
  altImage: juicyPeachIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vozol',
  puffs: '35,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #102:', handle);
