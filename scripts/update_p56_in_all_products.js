const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p56_extracted_data.json', 'utf8'));
const handle = 'buy-vozol-star-40000-puff-20mg-nicotine-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Vozol_Star_40000_puff_20mg_nicotine_vape_in_UAE.png?v=1779881988');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgBlueberryIce.png?v=1777839664');
const blueberryWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgBlueberryWatermelon.png?v=1777839664');
const coolMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgCoolmint.png?v=1777839663');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgMangoIce.png?v=1777839663');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgPeachIce.png?v=1777839664');
const strawberryKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgStrawberryKiwi.png?v=1777839664');

const flavorImages = {
  'Blueberry Ice': blueberryIceImg,
  'Blueberry Watermelon': blueberryWatermelonImg,
  'Cool mint': coolMintImg,
  'Mango Ice': mangoIceImg,
  'Peach Ice': peachIceImg,
  'Strawberry Kiwi': strawberryKiwiImg
};

const galleryImages = [
  heroImage,
  blueberryIceImg,
  blueberryWatermelonImg,
  coolMintImg,
  mangoIceImg,
  peachIceImg,
  strawberryKiwiImg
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
  rating: 4.6,
  reviewsCount: 55,
  image: heroImage,
  altImage: blueberryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vozol',
  puffs: '40,000 Puffs',
  nicotine: '20mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #56:', handle);
