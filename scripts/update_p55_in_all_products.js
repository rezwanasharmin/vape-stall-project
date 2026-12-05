const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p55_extracted_data.json', 'utf8'));
const handle = 'buy-myle-meta-max-18000-puff-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Myle_Meta_Max_18000_Puff_50mg_Disposable_Vape_in_UAE.png?v=1779882190');
const frozenMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgFrozenMango.png?v=1777839151');
const icedBlueberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedBlueberry.png?v=1777839151');
const icedMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedMint.png?v=1777839151');
const icedSweetPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedSweetPeach.png?v=1777839152');
const icedTropicalFruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedTropicalFruit.png?v=1777839151');
const icedWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedWatermelon.png?v=1777839151');

const flavorImages = {
  'Mango Ice': frozenMangoImg,
  'Blueberry Ice': icedBlueberryImg,
  'Miami Mint': icedMintImg,
  'Peach Ice': icedSweetPeachImg
};

const galleryImages = [
  heroImage,
  frozenMangoImg,
  icedBlueberryImg,
  icedMintImg,
  icedSweetPeachImg,
  icedTropicalFruitImg,
  icedWatermelonImg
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
  reviewsCount: 50,
  image: heroImage,
  altImage: frozenMangoImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Myle',
  puffs: '18,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #55:', handle);
