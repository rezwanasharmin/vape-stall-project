const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p20_extracted_data.json', 'utf8'));
const handle = 'buy-hqd-glaze-plus-12000-puffs-20mg-in-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg.webp?v=1794672248');
const iceMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Ice_Mint.webp?v=1794672264');
const lushIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Lush_Ice.webp?v=1794672278');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Blueberry_Ice.webp?v=1794672306');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Grape_Ice.webp?v=1794672334');

const flavorImages = {
  'Ice Mint': iceMintImg,
  'Lush Ice': lushIceImg,
  'Blueberry Ice': blueberryIceImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImage,
  iceMintImg,
  lushIceImg,
  blueberryIceImg,
  grapeIceImg
];

// Opt1 is Quantity Type, Opt2 is Flavours
const flavors = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  reviewsCount: 66,
  image: heroImage,
  altImage: iceMintImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'HQD',
  puffs: '12,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #20:', handle);
