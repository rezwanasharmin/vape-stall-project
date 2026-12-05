const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p54_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-joinone-ice-25000-puffs-50mg-pod-kit-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_JoinOne_Ice_25000_Puffs_50mg_Pod_Kit_in_UAE.png?v=1779882461');
const doubleMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsDoubleMint.png?v=1777838872');
const mangoKingImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoKing.png?v=1777838872');
const mangoPeachWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoPeachWatermelon.png?v=1777838871');
const cheeseCakeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgCheeseCakeflavour.png?v=1777838872');
const kiwiPassionFruitGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgKiwiPassionFruitGuava.png?v=1777838871');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgWatermelonIceflavour.png?v=1777838871');

const flavorImages = {
  'Double Mint': doubleMintImg,
  'Mango King': mangoKingImg,
  'Mango Peach Watermelon': mangoPeachWatermelonImg,
  'Cheese Cake': cheeseCakeImg,
  'Kiwi Passion Fruit Guava': kiwiPassionFruitGuavaImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImage,
  doubleMintImg,
  mangoKingImg,
  mangoPeachWatermelonImg,
  cheeseCakeImg,
  kiwiPassionFruitGuavaImg,
  watermelonIceImg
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
  rating: 4.9,
  reviewsCount: 54,
  image: heroImage,
  altImage: doubleMintImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Elf bar',
  puffs: '25,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #54:', handle);
