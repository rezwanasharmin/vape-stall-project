const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p44_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-sound-12000-puff-6mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Sound_12000_puff_6mg_vape_UAE.png?v=1780250069');
const blackcurrantMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBlackcurrantMint_34fffc68-6ec8-40a0-9834-e065addf330f.png?v=1777816082');
const blueOceanImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBLUEOCEAN_ea3fbe07-a7a0-43f0-99c3-165a4bddd369.png?v=1777816081');
const blueRazzLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBlueRazzLemonade_c0704579-a131-4e54-b15f-5ab5af49baab.png?v=1777816082');
const cherryFiestaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGCHERRYFIESTA_f205957a-04a4-4c97-bcf1-8aa06f2962c7.png?v=1777816082');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGLEMONLIME_6086f355-275b-49f3-98d7-2758d4149e59.png?v=1777816082');

const flavorImages = {
  'Blackcurrant Mint': blackcurrantMintImg,
  'Blue Ocean': blueOceanImg,
  'Blue Razz Lemonade': blueRazzLemonadeImg
};

const galleryImages = [
  heroImage,
  blackcurrantMintImg,
  blueOceanImg,
  blueRazzLemonadeImg,
  cherryFiestaImg,
  lemonLimeImg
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
  rating: 4.0,
  reviewsCount: 10,
  image: heroImage,
  altImage: blackcurrantMintImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Al Fakher',
  puffs: '12,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #44:', handle);
