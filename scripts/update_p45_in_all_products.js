const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p45_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-ice-adjust-15000-puff-6mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Ice_Adjust_15000_Puff_6mg_Vape_UAE-67eb-40ae-bf7d-d68440da692a.png?v=1780221680');
const berryBlueImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsBerryBlue_93f608e3-b6a7-4c97-8929-ba15db92e6a9.png?v=1777816027');
const lushIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsLushIce_20962d5b-fa2c-44aa-bafa-0f520e67943b.png?v=1777816026');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsMangoPineapple_e0336aff-5322-42b1-81ea-69b3e8d5d72c.png?v=1777816026');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsPeachice_0ab87395-001b-4f80-b352-2a595397ecb9.png?v=1777816026');
const twoAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsTWOAPPLE_89b5a4fb-98a4-45da-9ef9-1dc81b0219f7.png?v=1777816026');

const flavorImages = {
  'Berry Blue': berryBlueImg,
  'Lush Ice': lushIceImg,
  'Mango Pineapple': mangoPineappleImg,
  'Peach ice': peachIceImg,
  'Two Apple': twoAppleImg
};

const galleryImages = [
  heroImage,
  berryBlueImg,
  lushIceImg,
  mangoPineappleImg,
  peachIceImg,
  twoAppleImg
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
  reviewsCount: 20,
  image: heroImage,
  altImage: berryBlueImg,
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
console.log('Successfully updated', filePath, 'for Product #45:', handle);
