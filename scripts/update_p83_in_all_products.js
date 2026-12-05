const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p83_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-onyx-cloud-25000-puffs-5mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Onyx_Cloud_25000_Puffs_5mg_in_UAE.webp?v=1785150723');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgDoubleApple.webp?v=1785150673');
const fizzyLemonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgFizzyLemon.webp?v=1785150673');
const miamiMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgMiamiMint.webp?v=1785150673');
const butterscotchImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgButterscotchTobacco.webp?v=1785150673');

const flavorImages = {
  'Double Apple': doubleAppleImg,
  'Fizzy Lemon': fizzyLemonImg,
  'Miami Mint': miamiMintImg,
  'Butterscotch Tobacco': butterscotchImg
};

const galleryImages = [
  heroImg,
  doubleAppleImg,
  fizzyLemonImg,
  miamiMintImg,
  butterscotchImg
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
  reviewsCount: 88,
  image: heroImg,
  altImage: doubleAppleImg,
  galleryImages,
  category: 'Shisha/Hookah Disposable',
  brand: 'Pod Salt',
  puffs: '25,000 Puffs',
  nicotine: '5mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #83:', handle);
