const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p62_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-raya-d3-pro-30000-puffs-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Raya_D3_Pro_30000_Puffs_50mg_Disposable_Vape_in_UAE.png?v=1779554138');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProBlueberryice.png?v=1777840692');
const doubleMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProDoubleMango.png?v=1777840692');
const lycheeJuicyPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProLycheeJuicyPeach.png?v=1777840692');
const peachMangoWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProPeachMangoWatermelon.png?v=1777840692');
const strawberryKiwiIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProStrawberryKiwiIce.png?v=1777840693');

const flavorImages = {
  'Blueberry ice': blueberryIceImg,
  'Double Mango': doubleMangoImg,
  'Lychee Juicy Peach': lycheeJuicyPeachImg,
  'Peach Mango Watermelon': peachMangoWatermelonImg,
  'Strawberry Kiwi Ice': strawberryKiwiIceImg
};

const galleryImages = [
  heroImage,
  blueberryIceImg,
  doubleMangoImg,
  lycheeJuicyPeachImg,
  peachMangoWatermelonImg,
  strawberryKiwiIceImg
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
  price: 48,
  priceFormatted: 'Dhs. 48.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 20,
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
console.log('Successfully updated', filePath, 'for Product #62:', handle);
