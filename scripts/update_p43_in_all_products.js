const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p43_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-hypermax-15000-puff-6mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15k_85c15b93-eef1-4351-927a-8e291aaa0a5b.png?v=1777816199');
const blueberryGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kBlueberryGrape_8a983b2c-7b08-42a7-9f82-330e15ada4b3.png?v=1777816199');
const blueberryGumImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kBlueberryGum_790f6114-e2f2-42c9-ae26-d4863a2321c7.png?v=1777816199');
const cherryFiestaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kCherryFiesta_aa12c073-3ccd-4a7c-bdcf-2600d3805257.png?v=1777816199');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kLemonMint_f8807577-0280-4f2a-b5b8-31a19a7b4867.png?v=1777816199');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kMangoPineapple_d1a37ba5-3016-48a1-9008-c445414a1c70.png?v=1777816199');

const flavorImages = {
  'Blueberry Gum': blueberryGumImg,
  'Cherry Fiesta': cherryFiestaImg,
  'Lemon Mint': lemonMintImg,
  'Mango Pineapple': mangoPineappleImg
};

const galleryImages = [
  heroImage,
  blueberryGrapeImg,
  blueberryGumImg,
  cherryFiestaImg,
  lemonMintImg,
  mangoPineappleImg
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
  reviewsCount: 25,
  image: heroImage,
  altImage: blueberryGumImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Al Fakher',
  puffs: '15,000 Puffs',
  nicotine: '6mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #43:', handle);
