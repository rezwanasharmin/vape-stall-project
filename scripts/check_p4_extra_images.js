const fs = require('fs');
const s = fs.readFileSync('sheet_Media_Images.csv', 'utf8');
const lines = s.split('\n').filter(l => l.includes('buy-nasty-smooth-series-20mg-salt-nicotine-uae'));
lines.forEach((l, i) => {
  console.log(`--- Line ${i + 1} ---`);
  console.log(l.slice(0, 200));
});
// Also check sheet_Media_Images_Real.csv for any nasty liquid / e-liquid flavor images
const real = fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8').split('\n');
const nastyOther = real.filter(l => l.toLowerCase().includes('nasty') && !l.includes('bolt') && !l.includes('smooth'));
console.log('\nOther Nasty E-liquid images in Media Real:', nastyOther.length);
nastyOther.forEach(l => {
  const p = l.split('","');
  console.log(p[3], '|', p[7]);
});
