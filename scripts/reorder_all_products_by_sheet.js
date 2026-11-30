const fs = require('fs');

const orderedHandles = JSON.parse(fs.readFileSync('src/data/orderedSheetHandles.json', 'utf8'));

// Read allProducts.ts
const content = fs.readFileSync('src/data/allProducts.ts', 'utf8');

// Parse individual product objects from allProducts.ts
// We know allProductsList starts with: export const allProductsList: Product[] = [ ... ];
const prefix = "import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ";
const jsonPart = content.replace("import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ", '').replace(/;\s*$/, '');

let products;
try {
  products = eval('(' + jsonPart + ')');
  console.log('Successfully parsed products array, total count:', products.length);
} catch (e) {
  console.error('Failed to parse products with eval:', e.message);
  process.exit(1);
}

// 1. Fix Pod Salt Nexus 3500 image mismatch (no longer use shop-col-3 which was Lost Mary)
const podSaltNexus = products.find(p => p.handle === 'buy-pod-salt-nexus-3500-puff-20mg-disposable-vape-in-uae');
if (podSaltNexus) {
  podSaltNexus.image = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FBuy_Pod_Salt_Nexus_3500_puff_20mg_Disposable_Vape_in_UAE.png%3Fv%3D1779814416";
  podSaltNexus.altImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Fpodsaltnexus3500puffsPinkCitrusLemonade.png%3Fv%3D1777816976";
  podSaltNexus.galleryImages = [
    podSaltNexus.image,
    podSaltNexus.altImage,
    "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Fpodsaltnexus3500puffsKiwiGuavaPassion.png%3Fv%3D1777816976",
    "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Fpodsaltnexus3500puffsSourBluRaspberry.png%3Fv%3D1777816976",
    "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Fpodsaltnexus3500puffsStrawberryEnergy.png%3Fv%3D1777816976"
  ];
  console.log('Fixed Pod Salt Nexus 3500 image URLs');
}

// 2. Fix Lost Mary MT35000 image URLs
const lostMary = products.find(p => p.handle === 'buy-lost-mary-mt35000-puff-50mg-disposable-vape-in-uae');
if (lostMary) {
  lostMary.image = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Flostmarymt35000turboBerryBurst.png%3Fv%3D1777817960";
  lostMary.altImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Flostmarymt35000turboColaIce.png%3Fv%3D1777817960";
  lostMary.galleryImages = [
    lostMary.image,
    lostMary.altImage,
    "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Flostmarymt35000turboPeachGreenGrape.png%3Fv%3D1777817961",
    "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2Flostmarymt35000turboStrawberryKiwiIce.png%3Fv%3D1777817960"
  ];
  console.log('Fixed Lost Mary MT35000 image URLs');
}

// 3. Sort strictly by orderedSheetHandles
const handleOrder = new Map(orderedHandles.map((h, i) => [h.toLowerCase(), i]));
products.sort((a, b) => {
  const oA = handleOrder.has(a.handle.toLowerCase()) ? handleOrder.get(a.handle.toLowerCase()) : 9999;
  const oB = handleOrder.has(b.handle.toLowerCase()) ? handleOrder.get(b.handle.toLowerCase()) : 9999;
  return oA - oB;
});

console.log('Top 8 products after sorting:');
for (let i = 0; i < 8; i++) {
  console.log(`${i}: [${products[i].handle}] ${products[i].name}`);
}

// Save back to allProducts.ts
const newFileContent = `import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync('src/data/allProducts.ts', newFileContent, 'utf8');
console.log('Updated src/data/allProducts.ts successfully');
