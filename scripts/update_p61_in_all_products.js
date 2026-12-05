const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p61_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-trio-40000-puffs-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_Trio_40000_Puffs_50mg_Disposable_Vape_in_UAE.png?v=1779879020');
const blueRaspberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarTrio40000Puffs5_BlueRaspberryIce.png?v=1777840635');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarTrio40000Puffs5_MangoIce.png?v=1777840635');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarTrio40000Puffs5_Peachice.png?v=1777840635');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarTrio40000Puffs5_StrawberryIce.png?v=1777840635');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarTrio40000Puffs5_WatermelonIce.png?v=1777840635');

const flavorImages = {
  'Blue Raspberry Ice': blueRaspberryIceImg,
  'Mango Ice': mangoIceImg,
  'Peach ice': peachIceImg,
  'Strawberry Ice': strawberryIceImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImage,
  blueRaspberryIceImg,
  mangoIceImg,
  peachIceImg,
  strawberryIceImg,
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
  price: 47,
  priceFormatted: 'Dhs. 47.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 50,
  image: heroImage,
  altImage: blueRaspberryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Elf bar',
  puffs: '40,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #61:', handle);
