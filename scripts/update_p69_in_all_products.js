const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p69_extracted_data.json', 'utf8'));
const handle = 'vozol-star-12000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLSTAR12000Puffs50mg.png?v=1784284693');
const coolMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLSTAR12000Puffs50mgCoolMint.png?v=1784284693');
const kiwiPassionFruitGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLSTAR12000Puffs50mgKiwiPassionFruitGuava.png?v=1784284693');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLSTAR12000Puffs50mgMixedBerries.png?v=1784284693');
const watermelonBubbleGumImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLSTAR12000Puffs50mgWatermelonBubbleGum.png?v=1784284693');

const flavorImages = {
  'Cool Mint': coolMintImg,
  'Kiwi Passion Fruit Guava': kiwiPassionFruitGuavaImg,
  'Mixed Berries': mixedBerriesImg,
  'Watermelon Bubble Gum': watermelonBubbleGumImg
};

const galleryImages = [
  heroImage,
  coolMintImg,
  kiwiPassionFruitGuavaImg,
  mixedBerriesImg,
  watermelonBubbleGumImg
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
  rating: 5.0,
  reviewsCount: 67,
  image: heroImage,
  altImage: coolMintImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vozol',
  puffs: '12,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #69:', handle);
