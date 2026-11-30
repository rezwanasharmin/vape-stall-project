const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p2_extracted_data.json', 'utf8'));
const allProductsContent = fs.readFileSync('src/data/allProducts.ts', 'utf8');

const jsonPart = allProductsContent.replace("import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ", '').replace(/;\s*$/, '');
const products = eval('(' + jsonPart + ')');

const p2Index = products.findIndex(p => p.handle === 'waka-sopro-20000-puffs-50mg-in-uae');
console.log('Found Product #2 at index:', p2Index);

if (p2Index === -1) {
  console.error('Could not find Product #2 in allProductsList');
  process.exit(1);
}

const heroImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaSoPro20000Puffs50mginDubai_UAE_result.webp%3Fv%3D1790263998";
const strawberryKiwiImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FStrawberryKiwi_result_0789fe0c-acd9-4b99-a3ef-a0487d653a92.webp%3Fv%3D1790263998";
const freshMintImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FFreshMint_result.webp%3Fv%3D1790263998";
const darkCherryImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FDarkCherry_result.webp%3Fv%3D1790263998";
const watermelonChillImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWatermelonChill_result.webp%3Fv%3D1790245340";
const cappuccinoImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaPA25000Puffs50mgCAPPUCCINO.webp%3Fv%3D1792418376";
const cranberryGrapeImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FCranberryGrape_result.webp%3Fv%3D1790263998";

products[p2Index] = {
  id: products[p2Index].id || "prod-waka-sopro-20000",
  name: extracted.product.title,
  handle: extracted.product.handle,
  price: 50,
  priceFormatted: "Dhs. 50.00",
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 66,
  image: heroImage,
  altImage: strawberryKiwiImage,
  galleryImages: [
    heroImage,
    strawberryKiwiImage,
    freshMintImage,
    darkCherryImage,
    watermelonChillImage,
    cappuccinoImage,
    cranberryGrapeImage
  ],
  category: "Disposable Vape",
  brand: "Waka",
  puffs: "20,000 Puffs",
  nicotine: "50mg",
  inStock: true,
  isOutOfStock: false,
  flavors: [
    "Strawberry Kiwi",
    "Blueberry Raspberry",
    "Fresh Mint",
    "Watermelon Chill vape",
    "Grape Apple",
    "Sour Apple",
    "Triple Mango",
    "Dark Cherry",
    "Peach Ice",
    "Cappuccino"
  ],
  quantityTypes: [
    "1Pc/1Device",
    "10Pc/1Box"
  ],
  flavorImages: {
    "Strawberry Kiwi": strawberryKiwiImage,
    "Fresh Mint": freshMintImage,
    "Dark Cherry": darkCherryImage,
    "Watermelon Chill vape": watermelonChillImage,
    "Cappuccino": cappuccinoImage
  },
  description: extracted.product.description_html
};

const newFileContent = `import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync('src/data/allProducts.ts', newFileContent, 'utf8');

console.log('Successfully updated Product #2 in src/data/allProducts.ts:');
console.log('Handle:', products[p2Index].handle);
console.log('Title:', products[p2Index].name);
console.log('Flavors count:', products[p2Index].flavors.length);
console.log('Gallery images count:', products[p2Index].galleryImages.length);
