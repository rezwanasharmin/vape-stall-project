const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p13_extracted_data.json', 'utf8'));
const handle = 'buy-vaporesso-xros-4-mini-kit-pod';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKit.webp?v=1792960594');
const icePurpleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitIcePurple_result.webp?v=1792960579');
const spaceGrayImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitSpaceGray_result.webp?v=1792960579');
const camoYellowImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitCamoYellow_result.webp?v=1792960579');
const champagneGoldImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitChampagneGold_result.webp?v=1792960579');

const flavorImages = {
  'Ice Purple': icePurpleImg,
  'Space Gray': spaceGrayImg,
  'Camo Yellow': camoYellowImg,
  'Champagne Gold': champagneGoldImg
};

const galleryImages = [
  heroImage,
  icePurpleImg,
  spaceGrayImg,
  camoYellowImg,
  champagneGoldImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device'];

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
  price: 99,
  priceFormatted: 'Dhs. 99.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 55,
  image: heroImage,
  altImage: icePurpleImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Vaporesso',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #13:', handle);
