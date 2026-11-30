const https = require('https');

const urls = [
  'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelx_ACE_20000_Puffs_20mg.webp%3Fv%3D1794777320',
  'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgFreshMint.webp%3Fv%3D1794777357',
  'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgPineapplePassion.webp%3Fv%3D1794777331',
  'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgSTRAWBERRYBURST.webp%3Fv%3D1794777339',
  'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgTaroIceCream.webp%3Fv%3D1794777348'
];

urls.forEach((u, i) => {
  https.get(u, (res) => {
    console.log('URL ' + i + ': status=' + res.statusCode + ', size=' + res.headers['content-length'] + ', type=' + res.headers['content-type']);
  });
});
