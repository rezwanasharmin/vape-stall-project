const fs = require('fs');

function parseLine(text) {
  const res = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQ && text[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (c === ',' && !inQ) {
      res.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  res.push(cur);
  return res;
}

const media = fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8').split('\n');
const hits = media.filter(l => l.includes('buy-nasty-smooth-series-20mg-salt-nicotine-uae') || l.includes('15414610591974'));

console.log('Exact P4 images count in sheet_Media_Images_Real.csv:', hits.length);
const parsed = hits.map(h => {
  const p = parseLine(h);
  return {
    url: p[3],
    width: p[4],
    height: p[5],
    alt: p[6],
    title: p[7]
  };
});

parsed.forEach((img, i) => {
  console.log(`${i + 1}: ${img.url} (${img.width}x${img.height}) | alt: ${(img.alt || '').slice(0, 70)}`);
});
