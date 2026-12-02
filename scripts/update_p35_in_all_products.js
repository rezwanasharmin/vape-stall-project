const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p35_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-ep8000-puffs-disposable-vape-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_Bar_EP8000_Puffs_Disposable_Vape_20mg_in_UAE.png?v=1779780643');
const blackRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsBlackRaspberry_f36f7c93-b2eb-4b14-b8bd-919816a05968.png?v=1777817881');
const colaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsCola_56db0153-6f46-4cf1-80e4-c125a12f722d.png?v=1777817879');
const doubleMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsDoubleMango_bfc26251-86c6-4a21-b517-1de60acbe6e8.png?v=1777817880');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsStrawberryIce_64dd4cf9-f1aa-4523-aabb-6fdc9ba8a480.png?v=1777817880');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsWatermelon_676b9f97-a083-470a-a959-75c938d18447.png?v=1777817879');

const flavorImages = {
  'Black Raspberry': blackRaspberryImg,
  'Cola': colaImg,
  'Double Mango': doubleMangoImg,
  'Strawberry Ice': strawberryIceImg,
  'Watermelon': watermelonImg
};

const galleryImages = [
  heroImage,
  blackRaspberryImg,
  colaImg,
  doubleMangoImg,
  strawberryIceImg,
  watermelonImg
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
  price: 38,
  priceFormatted: 'Dhs. 38.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.9,
  reviewsCount: 28,
  image: heroImage,
  altImage: blackRaspberryImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Elf bar',
  puffs: '8,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #35:', handle);
