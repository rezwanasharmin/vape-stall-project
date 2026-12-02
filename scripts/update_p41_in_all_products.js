const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p41_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-mega-max-40000-puff-6mg-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Mega_Max_40000_Puff_6mg_Vape_in_UAE.png?v=1780250802');
const berryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000BerryIce_35e528ce-d6c7-4289-9fb9-d68303ee8456.png?v=1777816361');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000LemonMint_0f1cc55b-f102-4a10-a212-3f260531b80c.png?v=1777816364');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000MangoPineapple_5c661925-b21d-4486-9b5a-637d0df6c381.png?v=1777816361');
const mintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000Mint_821fd89f-883e-440d-88ae-2622b542c610.png?v=1777816361');
const strawberryPunchImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000StrawberryPunch_86f61dbb-3abe-405d-9e20-fc376c7bb4eb.png?v=1777816361');

const flavorImages = {
  'Berry Ice': berryIceImg,
  'Lemon Mint': lemonMintImg,
  'Mango Pineapple': mangoPineappleImg,
  'Mint': mintImg,
  'Strawberry Punch': strawberryPunchImg
};

const galleryImages = [
  heroImage,
  berryIceImg,
  lemonMintImg,
  mangoPineappleImg,
  mintImg,
  strawberryPunchImg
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
  reviewsCount: 10,
  image: heroImage,
  altImage: berryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Al Fakher',
  puffs: '40,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #41:', handle);
