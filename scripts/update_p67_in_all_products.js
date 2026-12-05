const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p67_extracted_data.json', 'utf8'));
const handle = 'yuoto-xxl-disposable-2500-puffs-50mg-in-dubai-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Yuoto_XXL_Disposable_2500_Puffs_50MG_in_Dubai_UAE.png?v=1784236554');
const bananaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgBananaIce.png?v=1784235941');
const cokeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgCokeIce.png?v=1784235940');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgGrapeice.png?v=1784235940');
const lycheeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgLycheeIce.png?v=1784235939');

const flavorImages = {
  'Banana Ice': bananaIceImg,
  'Coke Ice': cokeIceImg,
  'Grape Ice': grapeIceImg,
  'Lychee Ice': lycheeIceImg
};

const galleryImages = [
  heroImage,
  bananaIceImg,
  cokeIceImg,
  grapeIceImg,
  lycheeIceImg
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
  price: 30,
  priceFormatted: 'Dhs. 30.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 44,
  image: heroImage,
  altImage: bananaIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Yuoto',
  puffs: '2,500 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #67:', handle);
