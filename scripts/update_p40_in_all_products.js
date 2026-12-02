const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p40_extracted_data.json', 'utf8'));
const handle = 'al-fakher-salt-nicotine-30mg-e-liquid';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_30mg_Salt_Nicotine_E_Liquid_30ml_in_UAE.png?v=1779828174');
const blueRazzLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidBlueRazzLemonade_f951e442-ba07-490c-9118-3fca053d38f9.png?v=1777816396');
const blueberryRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidBlueberryRaspberry_fa75e7c7-ba1a-411f-b03f-bd0cba717653.png?v=1777816396');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidLemonMint_44e13a0c-4de6-43ce-b888-fc411ec57459.png?v=1777816396');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidMangoPineapple_429fcaef-78b9-44df-96d9-03b61087432c.png?v=1777816396');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidMixedBerries_f5bad97c-c670-43fb-a9c9-5b793447b3cf.png?v=1777816396');

const flavorImages = {
  'Blue Razz Lemonade': blueRazzLemonadeImg,
  'Blueberry Raspberry': blueberryRaspberryImg,
  'Lemon Mint': lemonMintImg,
  'Mango Pineapple': mangoPineappleImg,
  'Mixed Berries': mixedBerriesImg
};

const galleryImages = [
  heroImage,
  blueRazzLemonadeImg,
  blueberryRaspberryImg,
  lemonMintImg,
  mangoPineappleImg,
  mixedBerriesImg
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
  price: 35,
  priceFormatted: 'Dhs. 35.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.0,
  reviewsCount: 20,
  image: heroImage,
  altImage: blueRazzLemonadeImg,
  galleryImages,
  category: 'E-Liquid',
  brand: 'Al Fakher',
  nicotine: '30mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #40:', handle);
