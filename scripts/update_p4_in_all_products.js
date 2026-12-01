const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p4_extracted_data.json', 'utf8'));
const allProductsContent = fs.readFileSync('src/data/allProducts.ts', 'utf8');

const jsonPart = allProductsContent.replace("import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ", '').replace(/;\s*$/, '');
const products = eval('(' + jsonPart + ')');

const p4Index = products.findIndex(p => p.handle === 'buy-nasty-smooth-series-20mg-salt-nicotine-uae');
console.log('Found Product #4 at index:', p4Index);

if (p4Index === -1) {
  console.error('Could not find Product #4 in allProductsList');
  process.exit(1);
}

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt.webp?v=1791989950");
const mangoPeachImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_MANGO_PEACH.webp?v=1791990010");
const mentholImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_MENTHOL.webp?v=1791990181");
const cubanoImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_CUBANO_result.webp?v=1791990205");
const guavaIceImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_GUAVAICE.webp?v=1791990219");

const flavors = extracted.variants.map(v => v.opt1Value).filter(Boolean);

products[p4Index] = {
  id: products[p4Index].id || "prod-81",
  name: extracted.product.title,
  handle: extracted.product.handle,
  price: 35,
  priceFormatted: "Dhs. 35.00",
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: extracted.product.rating || 4.5,
  reviewsCount: extracted.product.reviews_count || 70,
  image: heroImage,
  altImage: mangoPeachImage,
  galleryImages: [
    heroImage,
    mangoPeachImage,
    mentholImage,
    cubanoImage,
    guavaIceImage
  ],
  category: "E-Liquid",
  brand: "Nasty",
  nicotine: "20mg",
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes: [
    "1Pc/30ml Bottle"
  ],
  flavorImages: {
    "MANGO PEACH": mangoPeachImage,
    "MENTHOL": mentholImage,
    "CUBANO": cubanoImage,
    "GUAVA ICE": guavaIceImage
  },
  description: extracted.product.description_html
};

const newFileContent = `import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync('src/data/allProducts.ts', newFileContent, 'utf8');

console.log('Successfully updated Product #4 in src/data/allProducts.ts:');
console.log('Handle:', products[p4Index].handle);
console.log('Title:', products[p4Index].name);
console.log('Flavors count:', products[p4Index].flavors.length);
console.log('Gallery images count:', products[p4Index].galleryImages.length);
