const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p63_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-moon-night-40000-puffs-vape-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Moon_Night_40000_Puffs_Vape_50mg_in_UAE.png?v=1779553956');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Moon_Night_40000_Puffs_Vape_50mg_in_UAE_ColaIce.png?v=1779553991');
const grapeRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Moon_Night_40000_Puffs_Vape_50mg_in_UAE_Grape_Raspberry.png?v=1779554047');
const kiwiPassionfruitGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarMoonNight40000KiwiPassionfruitGuava.png?v=1777840729');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarMoonNight40000Peachice.png?v=1777840729');
const strawberryKiwiIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarMoonNight40000StrawberryKiwiIce.png?v=1777840729');

const flavorImages = {
  'Cola Ice': colaIceImg,
  'Grape Raspberry': grapeRaspberryImg,
  'Kiwi Passionfruit Guava': kiwiPassionfruitGuavaImg,
  'Peach ice': peachIceImg,
  'Strawberry Kiwi Ice': strawberryKiwiIceImg
};

const galleryImages = [
  heroImage,
  colaIceImg,
  grapeRaspberryImg,
  kiwiPassionfruitGuavaImg,
  peachIceImg,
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
  price: 50,
  priceFormatted: 'Dhs. 50.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.5,
  reviewsCount: 40,
  image: heroImage,
  altImage: colaIceImg,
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
console.log('Successfully updated', filePath, 'for Product #63:', handle);
