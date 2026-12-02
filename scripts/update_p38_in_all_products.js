const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p38_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-bc10000-puffs-disposable-vape-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_BC10000_Puffs_Disposable_Vape_20mg_in_UAE.png?v=1779815474');
const blackberryCranberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlackberryCranberry.png?v=1777816620');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlueRazzIce.png?v=1777816620');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGLemonLime.png?v=1777816620');
const pineappleStrawberryBananaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGPineappleStrawberryBanana.png?v=1777816622');
const strawberryKiwiIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGStrawberryKiwiIce.png?v=1777816620');
const tobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGTobacco.png?v=1777816620');

const flavorImages = {
  'Blackberry Cranberry': blackberryCranberryImg,
  'Blue Raspberry': blueRazzIceImg,
  'Lemon Lime': lemonLimeImg,
  'Strawberry Kiwi': strawberryKiwiIceImg
};

const galleryImages = [
  heroImage,
  blackberryCranberryImg,
  blueRazzIceImg,
  lemonLimeImg,
  pineappleStrawberryBananaImg,
  strawberryKiwiIceImg,
  tobaccoImg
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
  rating: 4.8,
  reviewsCount: 45,
  image: heroImage,
  altImage: blackberryCranberryImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Elf bar',
  puffs: '10,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #38:', handle);
