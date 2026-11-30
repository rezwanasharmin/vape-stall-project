const https = require('https');
const fs = require('fs');

const sheetId = '1kL4UaPTthVivq9mIOCvIJED67QvpJVIfdBvhjNF11Mg';

function fetchUrl(targetUrl) {
  return new Promise((resolve, reject) => {
    https.get(targetUrl, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve(body));
    }).on('error', reject);
  });
}

async function run() {
  const tabNames = [' Media Images', 'Media Images', 'Products (with variants)', 'Collections'];
  for (const name of tabNames) {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`;
    console.log(`Testing export for tab: "${name}" ...`);
    const csv = await fetchUrl(url);
    console.log(`Received: ${csv.length} bytes. First 300 chars:`);
    console.log(csv.substring(0, 300));
    console.log('-----------------------------------');
    if (csv.length > 500 && !csv.includes('<!DOCTYPE html>')) {
      fs.writeFileSync(`sheet_${name.trim().replace(/\s+/g, '_')}.csv`, csv, 'utf8');
      console.log(`Saved sheet_${name.trim().replace(/\s+/g, '_')}.csv`);
    }
  }
}

run().catch(console.error);
