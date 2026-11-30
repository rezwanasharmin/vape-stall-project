const fs = require('fs');

const path = 'src/data/allProducts.ts';
let content = fs.readFileSync(path, 'utf8');

// Parse products by reading the file
// We extract the array of products from the typescript file
const startToken = 'export const allProductsList: Product[] = [';
const startIndex = content.indexOf(startToken);
const endIndex = content.lastIndexOf('];');

if (startIndex !== -1 && endIndex !== -1) {
  const jsonStr = content.substring(startIndex + startToken.length - 1, endIndex + 1);
  const products = JSON.parse(jsonStr);

  const wakaIndex = products.findIndex(p => p.handle === 'buy-waka-blade-50000-puffs-20mg');
  if (wakaIndex !== -1) {
    console.log('Found Waka Blade at index:', wakaIndex);
    const [waka] = products.splice(wakaIndex, 1);

    // Update Waka properties
    waka.image = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaBlade50000Puffs_20mgdisposableVape_result.webp%3Fv%3D1790245340';
    waka.altImage = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FStrawberryKiwi_result_3fd37f45-224d-4f6b-af20-99b56bb91c25.webp%3Fv%3D1790245340';
    waka.galleryImages = [
      'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaBlade50000Puffs_20mgdisposableVape_result.webp%3Fv%3D1790245340',
      'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FStrawberryKiwi_result_3fd37f45-224d-4f6b-af20-99b56bb91c25.webp%3Fv%3D1790245340',
      'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWatermelonChill_result.webp%3Fv%3D1790245340',
      'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FBananaIce_result.webp%3Fv%3D1790245340',
      'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FSakuraGrape_result.webp%3Fv%3D1790245340'
    ];
    waka.flavorImages = {
      'Strawberry Kiwi': 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FStrawberryKiwi_result_3fd37f45-224d-4f6b-af20-99b56bb91c25.webp%3Fv%3D1790245340',
      'Watermelon Chill': 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWatermelonChill_result.webp%3Fv%3D1790245340',
      'Banana Ice': 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FBananaIce_result.webp%3Fv%3D1790245340',
      'Sakura Grape': 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FSakuraGrape_result.webp%3Fv%3D1790245340'
    };
    waka.flavors = [
      'Strawberry Kiwi',
      'Watermelon Chill',
      'Banana Ice',
      'Sakura Grape',
      'Blue Razz Blackberry',
      'Triple Mango',
      'Pineapple Passion Fruit',
      'Miami Mint',
      'Mango Peach Watermelon'
    ];
    waka.quantityTypes = ['1Pc/1Device', '10Pc/1Box'];
    waka.price = 55;
    waka.priceFormatted = 'Dhs. 55.00';
    waka.rating = 4.9;
    waka.reviewsCount = 52;

    // Place Waka Blade at the very top (Position #0) of the catalog
    products.unshift(waka);

    const newContent = content.substring(0, startIndex) +
      startToken + '\n' +
      products.map(p => '  ' + JSON.stringify(p, null, 2).replace(/\n/g, '\n  ')).join(',\n') +
      '\n];\n';

    fs.writeFileSync(path, newContent, 'utf8');
    console.log('Successfully reordered allProductsList with Waka Blade at Index 0!');
  }
}
