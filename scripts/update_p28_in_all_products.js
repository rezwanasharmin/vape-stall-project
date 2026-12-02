const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p28_extracted_data.json', 'utf8'));
const handle = 'buy-relx-ace-20000-puffs-20mg-vape-in-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_ACE_20000_Puffs_20mg.webp?v=1794777320');
const pineapplePassionImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgPineapplePassion.webp?v=1794777331');
const strawberryBurstImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgSTRAWBERRYBURST.webp?v=1794777339');
const taroIceCreamImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgTaroIceCream.webp?v=1794777348');
const freshMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgFreshMint.webp?v=1794777357');

const flavorImages = {
  'Pineapple Passion': pineapplePassionImg,
  'Strawberry Burst': strawberryBurstImg,
  'Taro Ice Cream': taroIceCreamImg,
  'Fresh Mint': freshMintImg
};

const galleryImages = [
  heroImage,
  pineapplePassionImg,
  strawberryBurstImg,
  taroIceCreamImg,
  freshMintImg
];

// Opt1 is Quantity Type, Opt2 is Flavors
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
  price: 48,
  priceFormatted: 'Dhs. 48.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 15,
  image: heroImage,
  altImage: pineapplePassionImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Relx',
  puffs: '20,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #28:', handle);
