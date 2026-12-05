const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p66_extracted_data.json', 'utf8'));
const handle = 'yuoto-3000-puffs-50mg-vape-online-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO_3000_Puffs_50mg_Vape_Online_in_UAE.png?v=1784233461');
const bananaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgBANANAICE.png?v=1784233044');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgBlueRazzIce.png?v=1784233045');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgBlueberryice.png?v=1784233045');
const cottonCandyIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgCottonCandyIce.png?v=1784233045');

const flavorImages = {
  'Banana Ice': bananaIceImg,
  'Blue Razz Ice': blueRazzIceImg,
  'Blueberry ice': blueberryIceImg,
  'Cotton Candy Ice': cottonCandyIceImg
};

const galleryImages = [
  heroImage,
  bananaIceImg,
  blueRazzIceImg,
  blueberryIceImg,
  cottonCandyIceImg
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
  reviewsCount: 50,
  image: heroImage,
  altImage: bananaIceImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Yuoto',
  puffs: '3,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #66:', handle);
