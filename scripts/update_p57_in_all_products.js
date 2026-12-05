const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p57_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-ice-king-pro-40000-puffs-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_Ice_King_Pro_40000_Puffs_50mg_Disposable_Vape_in_UAE.png?v=1779880066');
const assamTeaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeAssamTea.png?v=1777840190');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeColaIce.png?v=1777840190');
const kiwiPassionFruitGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeKiwiPassionFruitGuava.png?v=1777840190');
const roseMojitoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeRoseMojito.png?v=1777840190');
const taroIceCreamImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeTaroIceCream.png?v=1777840190');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeWatermelonIce.png?v=1777840190');

const flavorImages = {
  'Assam Tea': assamTeaImg,
  'Cola Ice': colaIceImg,
  'Kiwi Passion Fruit Guava': kiwiPassionFruitGuavaImg,
  'Rose Mojito': roseMojitoImg,
  'Taro Ice Cream': taroIceCreamImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImage,
  assamTeaImg,
  colaIceImg,
  kiwiPassionFruitGuavaImg,
  roseMojitoImg,
  taroIceCreamImg,
  watermelonIceImg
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
  price: 48,
  priceFormatted: 'Dhs. 48.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 40,
  image: heroImage,
  altImage: assamTeaImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Elf bar',
  puffs: '40,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #57:', handle);
