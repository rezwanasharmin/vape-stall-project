const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p5_extracted_data.json', 'utf8'));
const handle = 'buy-waka-sopro-pa10000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKA_soPro_PA10000_puffs_50mg.webp?v=1792413240');
const mangoPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgMangoPeach.webp?v=1792413266');
const sakuraGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgSakuraGrape.webp?v=1792413274');
const cranberryGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgCranberryGrape.webp?v=1792413289');
const kiwiPassionGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgKIWIPASSIONGUAVA.webp?v=1792413254');

const flavorImages = {
  'Mango Peach': mangoPeachImg,
  'Sakura Grape': sakuraGrapeImg,
  'Cranberry Grape': cranberryGrapeImg,
  'Kiwi Passion Guava': kiwiPassionGuavaImg
};

const galleryImages = [
  heroImage,
  mangoPeachImg,
  sakuraGrapeImg,
  cranberryGrapeImg,
  kiwiPassionGuavaImg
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
  rating: 4.7,
  reviewsCount: 63,
  image: heroImage,
  altImage: mangoPeachImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Waka',
  puffs: '10,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #5:', handle);
