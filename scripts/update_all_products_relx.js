const fs = require('fs');

const path = 'src/data/allProducts.ts';
let content = fs.readFileSync(path, 'utf8');

const targetOld = `    "id": "prod-105",
    "name": "Relx ACE 20000 Puffs 20mg disposable Vape",
    "handle": "buy-relx-ace-20000-puffs-20mg-vape-in-dubai",
    "price": 48,
    "priceFormatted": "Dhs. 48.00",
    "comparePrice": 450,
    "comparePriceFormatted": "Dhs. 450.00",
    "savingsFormatted": "Save Dhs. 402.00",
    "rating": 4.8,
    "reviewsCount": 65,
    "image": "/images/products/shop-col-10-primary.png",
    "altImage": "/images/products/shop-col-10-secondary.png",
    "galleryImages": [
      "/images/products/shop-col-10-primary.png",
      "/images/products/shop-col-10-secondary.png"
    ],
    "category": "Pods System",
    "brand": "Relx",
    "inStock": true,
    "isOutOfStock": false,
    "flavors": [
      "1Pc/1Device",
      "10Pc/1Box"
    ],
    "quantityTypes": [
      "Watermelon Chill",
      "Fresh Mint",
      "Strawberry Burst",
      "Tangy Grape",
      "Pineapple Passion",
      "Taro Ice Cream",
      "Blueberry Raspberry",
      "Creamy Tobacco",
      "Pistachio Delight",
      "Kiwi Guava Passion"
    ],`;

const replacement = `    "id": "prod-105",
    "name": "Relx ACE 20000 Puffs 20mg disposable Vape",
    "handle": "buy-relx-ace-20000-puffs-20mg-vape-in-dubai",
    "price": 48,
    "priceFormatted": "Dhs. 48.00",
    "comparePrice": 450,
    "comparePriceFormatted": "Dhs. 450.00",
    "savingsFormatted": "Save Dhs. 402.00",
    "rating": 4.8,
    "reviewsCount": 65,
    "image": "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelx_ACE_20000_Puffs_20mg.webp%3Fv%3D1794777320",
    "altImage": "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgFreshMint.webp%3Fv%3D1794777357",
    "galleryImages": [
      "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelx_ACE_20000_Puffs_20mg.webp%3Fv%3D1794777320",
      "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgFreshMint.webp%3Fv%3D1794777357",
      "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgPineapplePassion.webp%3Fv%3D1794777331",
      "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgSTRAWBERRYBURST.webp%3Fv%3D1794777339",
      "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgTaroIceCream.webp%3Fv%3D1794777348"
    ],
    "flavorImages": {
      "Fresh Mint": "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgFreshMint.webp%3Fv%3D1794777357",
      "Pineapple Passion": "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgPineapplePassion.webp%3Fv%3D1794777331",
      "Strawberry Burst": "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgSTRAWBERRYBURST.webp%3Fv%3D1794777339",
      "Taro Ice Cream": "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgTaroIceCream.webp%3Fv%3D1794777348"
    },
    "category": "Pods System",
    "brand": "Relx",
    "inStock": true,
    "isOutOfStock": false,
    "flavors": [
      "Fresh Mint",
      "Pineapple Passion",
      "Strawberry Burst",
      "Taro Ice Cream",
      "Watermelon Chill",
      "Tangy Grape",
      "Blueberry Raspberry",
      "Creamy Tobacco",
      "Pistachio Delight",
      "Kiwi Guava Passion"
    ],
    "quantityTypes": [
      "1Pc/1Device",
      "10Pc/1Box"
    ],`;

if (content.includes(targetOld)) {
  content = content.replace(targetOld, replacement);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Successfully updated src/data/allProducts.ts!');
} else {
  console.log('Target string not found in src/data/allProducts.ts');
}
