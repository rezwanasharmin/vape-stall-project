const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p46_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-bc10000-puff-disposable-vape-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_BC10000_Puff_Disposable_Vape_50MG_in_UAE.png?v=1780221441');
const blackberryCranberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlackberryCranberry_dae0f619-040f-4b24-ace6-8650c204af7a.png?v=1777816655');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlueRazzIce_d623e3ed-6096-4ee6-a06b-441f72052684.png?v=1777816656');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGLemonLime_f83ffaff-92db-40cb-8f84-53b2113bee2c.png?v=1777816656');
const pineappleStrawberryBananaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGPineappleStrawberryBanana_788b570c-ce0e-450c-8bfb-d220f781d06b.png?v=1777816656');
const strawberryKiwiIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGStrawberryKiwiIce_e21a797b-b1b5-49da-b0d3-cfaa1a24da7e.png?v=1777816655');
const tobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGTobacco_8a440f20-cce6-4cc0-9a8f-be8b241e3d8f.png?v=1777816656');

const flavorImages = {
  'Blackberry Cranberry': blackberryCranberryImg,
  'Blue Razz Ice': blueRazzIceImg,
  'Lemon Lime': lemonLimeImg,
  'Pineapple Strawberry Banana': pineappleStrawberryBananaImg,
  'Strawberry Kiwi Ice': strawberryKiwiIceImg,
  'Tobacco': tobaccoImg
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
  rating: 4.9,
  reviewsCount: 42,
  image: heroImage,
  altImage: blackberryCranberryImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Elf bar',
  puffs: '10,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #46:', handle);
