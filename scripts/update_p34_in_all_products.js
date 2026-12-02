const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p34_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-e-hose-x-60000-puff-6mg-vape';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_E_Hose_X_60000_puff_6mg_vape.png?v=1779780224');
const blueRazzLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahBlueRazzLemonade_a146a6e3-5324-4c3a-87bf-182e813f74b9.png?v=1777820905');
const cherryFiestaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahCherryFieasta_00e3850e-814c-4786-95ba-c93d19bb50ff.png?v=1777820905');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahGrape_5b8b3cb3-c72c-4c35-9b42-eda6aa76b486.png?v=1777820904');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahMangoPineapple_59204b8a-2784-46e8-82a7-844354936a3a.png?v=1777820904');
const watermelonCherryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahWatermelonCherry_62ed35e9-ef6d-468c-923f-fdbb70985c25.png?v=1777820904');

const flavorImages = {
  'Blue Razz Lemonade': blueRazzLemonadeImg,
  'Cherry Fiesta': cherryFiestaImg,
  'Grape': grapeImg,
  'Mango Pineapple': mangoPineappleImg,
  'Watermelon Cherry': watermelonCherryImg
};

const galleryImages = [
  heroImage,
  blueRazzLemonadeImg,
  cherryFiestaImg,
  grapeImg,
  mangoPineappleImg,
  watermelonCherryImg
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
  price: 55,
  priceFormatted: 'Dhs. 55.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.9,
  reviewsCount: 12,
  image: heroImage,
  altImage: blueRazzLemonadeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Al Fakher',
  puffs: '60,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #34:', handle);
