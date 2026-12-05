const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p96_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-super-cool-50mg-salt-nic-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySuperCool50MGSaltNicotineinDubai_result.webp?v=1789339485');
const pineappleIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PineappleIce_result_2d27bdcc-9101-4488-86d6-a29cb28c9e37.webp?v=1789339485');
const mangoPeachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MangoPeachIce_result.webp?v=1789339485');
const lycheeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/LycheeIce_result.webp?v=1789339485');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/StrawberryIce_result_dd9b2eb2-25c6-4ad1-9330-3aa64c273968.webp?v=1789339485');

const flavorImages = {
  'Pineapple Ice': pineappleIceImg,
  'Mango Peach Ice': mangoPeachIceImg,
  'Lychee Ice': lycheeIceImg,
  'Strawberry Ice': strawberryIceImg
};

const galleryImages = [
  heroImg,
  pineappleIceImg,
  mangoPeachIceImg,
  lycheeIceImg,
  strawberryIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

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
  rating: 4.8,
  reviewsCount: 70,
  image: heroImg,
  altImage: pineappleIceImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Nasty',
  nicotine: '50mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes: [],
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #96:', handle);
