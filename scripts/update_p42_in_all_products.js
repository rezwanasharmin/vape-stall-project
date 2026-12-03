const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p42_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-ultra-25000-puff-5mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_crown_bar_ultra_25000_puff_5mg_in_UAE.png?v=1780250548');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000Puffs_Lemon_Mint.png?v=1780250639');
const lushIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000Puffs_Lush_Ice.png?v=1780250669');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000PuffsMangoPineapple_191773d5-62e6-42b0-a822-83a8802b5ff9.png?v=1777816289');
const mintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000PuffsMint_884145db-045d-4a4e-acc3-d508e5a36adf.png?v=1777816289');
const mixedBerryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000PuffsMixedBerry_fc1aa31c-8e87-49be-8f32-c423c2cef18e.png?v=1777816289');

const flavorImages = {
  'MIXED BERRY': mixedBerryImg
};

const galleryImages = [
  heroImage,
  lemonMintImg,
  lushIceImg,
  mangoPineappleImg,
  mintImg,
  mixedBerryImg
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
  price: 45,
  priceFormatted: 'Dhs. 45.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.5,
  reviewsCount: 30,
  image: heroImage,
  altImage: mixedBerryImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Al Fakher',
  puffs: '25,000 Puffs',
  nicotine: '5mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #42:', handle);
