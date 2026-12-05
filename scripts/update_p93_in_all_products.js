const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p93_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-smooth-35mg-salt-nicotine-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySmoothSeries35MGSaltNicotineinDubai_result.webp?v=1789233931');
const guavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Guava_result.webp?v=1789233931');
const blueberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blueberry_result.webp?v=1789233931');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_423e3334-bc25-4aec-9d2c-3d62cd2a0a93.webp?v=1789233930');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Peachice_result.webp?v=1789233931');

const flavorImages = {
  'Guava': guavaImg,
  'Blueberry': blueberryImg,
  'Watermelon Ice': watermelonIceImg,
  'Peach Ice': peachIceImg
};

const galleryImages = [
  heroImg,
  guavaImg,
  blueberryImg,
  watermelonIceImg,
  peachIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  rating: 4.7,
  reviewsCount: 65,
  image: heroImg,
  altImage: guavaImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Nasty',
  nicotine: '35mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes: [],
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #93:', handle);
