const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p58_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-ice-king-30000-puff-disposable-vape-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_Ice_King_30000_Puffs_Disposable_Vape_50mg_in_UAE.png?v=1779879728');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsBlueberryice.png?v=1777840330');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsColaIce.png?v=1777840331');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsDoubleApple.png?v=1777840331');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsGrapeIce.png?v=1777840331');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsPeachice.png?v=1777840331');

const flavorImages = {
  'Blueberry ice': blueberryIceImg,
  'Cola Ice': colaIceImg,
  'Double Apple': doubleAppleImg,
  'Grape Ice': grapeIceImg,
  'Peach ice': peachIceImg
};

const galleryImages = [
  heroImage,
  blueberryIceImg,
  colaIceImg,
  doubleAppleImg,
  grapeIceImg,
  peachIceImg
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
  rating: 4.8,
  reviewsCount: 30,
  image: heroImage,
  altImage: blueberryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Elf bar',
  puffs: '30,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #58:', handle);
