const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p65_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-joinone-25000-puff-50mg-replacement-pod-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_JoinOne_Ice_25000_puff_50mg_replacement_pod_in_UAE.png?v=1779547202');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsBlueberryice.png?v=1779405530');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsColaIce.png?v=1779405530');
const doubleMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsDoubleMint..png?v=1779547345');
const mangoKingImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoKing..png?v=1779547388');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsWatermelonIce.png?v=1779405530');

const flavorImages = {
  'Blueberry ice': blueberryIceImg,
  'Cola Ice': colaIceImg,
  'Double Mint': doubleMintImg,
  'Mango King': mangoKingImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImage,
  blueberryIceImg,
  colaIceImg,
  doubleMintImg,
  mangoKingImg,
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
  price: 37,
  priceFormatted: 'Dhs. 37.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 30,
  image: heroImage,
  altImage: blueberryIceImg,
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
console.log('Successfully updated', filePath, 'for Product #65:', handle);
