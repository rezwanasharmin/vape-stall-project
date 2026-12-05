const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p70_extracted_data.json', 'utf8'));
const handle = 'vozol-shisha-25000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_VOZOL_SHISHA_25000_Puffs_50mg_in_UAE_nbsp.svg?v=1784288751');
const love777Img = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Love777.jpg?v=1784288966');
const mangoFreezeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_MangoFreezePoster.jpg?v=1784288976');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Peach_Ice.jpg?v=1784288999');
const grapeMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Grape_Mint.jpg?v=1784289019');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Blueberry_ice.jpg?v=1784289033');

const flavorImages = {
  'Love 777': love777Img,
  'Mango Freeze': mangoFreezeImg,
  'Peach Ice': peachIceImg,
  'Grape Mint': grapeMintImg,
  'Blueberry Ice': blueberryIceImg
};

const galleryImages = [
  heroImage,
  love777Img,
  mangoFreezeImg,
  peachIceImg,
  grapeMintImg,
  blueberryIceImg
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
  rating: 5.0,
  reviewsCount: 68,
  image: heroImage,
  altImage: love777Img,
  galleryImages,
  category: 'Shisha/Hookah Disposable',
  brand: 'Vozol',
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
console.log('Successfully updated', filePath, 'for Product #70:', handle);
