const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p105_extracted_data.json', 'utf8'));
const handle = 'buy-mazaya-cloud-aura-50000-puffs-6mg';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MazayaCloudAURA50000PuffsDisposableVape6mg_result.webp?v=1789912207');
const berryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BerryIce_result.webp?v=1789912207');
const grapeMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeMint_result.webp?v=1789912207');
const loveImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Love_result.webp?v=1789912207');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MangoIce_result_fb0f66e9-625a-4a7d-872a-fe859842c424.webp?v=1789912207');

const flavorImages = {
  'Berry Ice': berryIceImg,
  'Grape Mint': grapeMintImg,
  'Love': loveImg,
  'Mango Ice': mangoIceImg
};

const galleryImages = [
  heroImg,
  berryIceImg,
  grapeMintImg,
  loveImg,
  mangoIceImg
];

// Opt1 = Quantity Type, Opt2 = Flavours
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const flavors = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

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
  price: 49,
  priceFormatted: 'Dhs. 49.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 60,
  image: heroImg,
  altImage: berryIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Mazaya',
  puffs: '50,000 Puffs',
  nicotine: '6mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #105:', handle);
