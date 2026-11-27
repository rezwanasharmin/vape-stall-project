const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// 1. Read env
const envFile = fs.readFileSync('.env.local', 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const idx = trimmed.indexOf('=');
    if (idx > 0) {
      env[trimmed.substring(0, idx).trim()] = trimmed.substring(idx + 1).trim();
    }
  }
});

const supabaseUrl = env['NEXT_PUBLIC_SUPABASE_URL'];
const supabaseKey = env['NEXT_PUBLIC_SUPABASE_ANON_KEY'];
const supabase = createClient(supabaseUrl, supabaseKey);

// 2. Existing image mappings
function getExistingImageMap() {
  const map = new Map();

  const filesToCheck = ['src/data/products.ts', 'src/data/shopProducts.ts', 'src/data/offerProducts.ts'];
  for (const f of filesToCheck) {
    try {
      const content = fs.readFileSync(f, 'utf8');
      const handleMatches = [...content.matchAll(/"handle":\s*"([^"]+)"[\s\S]*?"image":\s*"([^"]+)"/g)];
      for (const m of handleMatches) {
        if (!map.has(m[1])) {
          map.set(m[1], m[2]);
        }
      }
    } catch (e) {}
  }
  return map;
}

// 3. Category helper
function detectCategory(title, tags, handle) {
  const text = (title + ' ' + tags.join(' ') + ' ' + handle).toLowerCase();
  if (text.includes('shisha') || text.includes('hookah')) return 'Shisha/Hookah Disposable';
  if (text.includes('pod salt') || text.includes('e-liquid') || text.includes('salt nic') || text.includes('eliquid')) return 'E-Liquid';
  if (text.includes('pods system') || text.includes('pod kit') || text.includes('relx') || text.includes('oxva') || text.includes('vaporesso')) return 'Pods System';
  if (text.includes('nicotine pouch') || text.includes('pouch') || text.includes('velo') || text.includes('fox')) return 'Nicotine Pouches';
  return 'Disposable Vape';
}

// 4. CSV Streaming parser
class CSVReader {
  constructor(filePath) {
    this.filePath = filePath;
  }

  async parseAll() {
    const stream = fs.createReadStream(this.filePath, { encoding: 'utf8' });
    let currentField = '';
    let currentRow = [];
    let insideQuotes = false;
    let headers = null;

    const productsMap = new Map();

    for await (const chunk of stream) {
      for (let i = 0; i < chunk.length; i++) {
        const char = chunk[i];
        const nextChar = chunk[i + 1];

        if (char === '"') {
          if (insideQuotes && nextChar === '"') {
            currentField += '"';
            i++;
          } else {
            insideQuotes = !insideQuotes;
          }
        } else if (char === ',' && !insideQuotes) {
          currentRow.push(currentField);
          currentField = '';
        } else if ((char === '\r' || char === '\n') && !insideQuotes) {
          if (char === '\r' && nextChar === '\n') {
            i++;
          }
          currentRow.push(currentField);
          currentField = '';

          if (currentRow.length > 1) {
            if (!headers) {
              headers = currentRow.map(h => h.trim());
            } else {
              const handle = currentRow[0]?.trim();
              if (handle) {
                if (!productsMap.has(handle)) {
                  productsMap.set(handle, {
                    handle: handle,
                    title: currentRow[1]?.trim() || '',
                    tags: currentRow[2]?.split(',').map(t => t.trim()).filter(Boolean) || [],
                    vendor: currentRow[3]?.trim() || '',
                    seo_title: currentRow[12]?.trim() || '',
                    seo_description: currentRow[13]?.trim() || '',
                    description_html: currentRow[16] || '',
                    variants: [],
                    flavors: new Set(),
                    quantityTypes: new Set(),
                    minPrice: 999999,
                    maxPrice: 0,
                  });
                }

                const p = productsMap.get(handle);
                const opt1Val = currentRow[7]?.trim() || '';
                const opt2Val = currentRow[8]?.trim() || '';
                const price = parseFloat(currentRow[11]) || 0;
                const sku = currentRow[10]?.trim() || '';
                const inventory = parseInt(currentRow[14], 10) || 50;

                if (opt1Val) p.flavors.add(opt1Val);
                if (opt2Val) p.quantityTypes.add(opt2Val);
                if (price > 0) {
                  if (price < p.minPrice) p.minPrice = price;
                  if (price > p.maxPrice) p.maxPrice = price;
                }

                p.variants.push({
                  flavor: opt1Val,
                  quantity_type: opt2Val,
                  sku: sku,
                  price: price,
                  inventory_quantity: inventory,
                });
              }
            }
          }
          currentRow = [];
        } else {
          currentField += char;
        }
      }
    }

    return productsMap;
  }
}

async function migrate() {
  console.log('--- Starting Supabase Migration ---');
  const imageMap = getExistingImageMap();
  const reader = new CSVReader('sheet_data.csv');
  const productsMap = await reader.parseAll();
  console.log(`Parsed ${productsMap.size} products.`);

  const productsToInsert = [];
  const variantsToInsert = [];

  let idx = 0;
  for (const [handle, p] of productsMap.entries()) {
    idx++;
    const defaultImage = imageMap.get(handle) || `/images/products/shop-col-${(idx % 12) + 1}-primary.png`;
    const altImage = defaultImage.replace('primary', 'secondary');
    const category = detectCategory(p.title, p.tags, handle);
    const finalPrice = p.minPrice === 999999 ? 45.00 : p.minPrice;
    const comparePrice = p.maxPrice > finalPrice ? p.maxPrice : null;

    // Detect vendor brand name
    let vendor = p.vendor;
    if (!vendor || vendor.toLowerCase() === 'vape stall') {
      const firstTag = p.tags[0];
      if (firstTag && !firstTag.toLowerCase().includes('disposable') && !firstTag.toLowerCase().includes('offer')) {
        vendor = firstTag;
      } else {
        vendor = p.title.split(' ')[0];
      }
    }

    productsToInsert.push({
      id: `prod-${idx}`,
      handle: handle,
      title: p.title,
      description_html: p.description_html,
      vendor: vendor,
      category: category,
      tags: p.tags,
      price: finalPrice,
      compare_at_price: comparePrice,
      image_url: defaultImage,
      alt_image_url: altImage,
      gallery_images: [defaultImage, altImage],
      seo_title: p.seo_title || p.title,
      seo_description: p.seo_description || `${p.title} online in UAE from Vape Stall. Fast same-day delivery.`,
      rating: 4.8,
      reviews_count: 20 + (idx % 60),
      in_stock: true,
      is_out_of_stock: false,
      badge: p.tags.includes('offer') ? 'Offer' : p.tags.includes('most-popular') ? 'Hot' : null,
      flavors: Array.from(p.flavors),
      quantity_types: Array.from(p.quantityTypes),
    });

    for (const v of p.variants) {
      variantsToInsert.push({
        product_handle: handle,
        flavor: v.flavor,
        quantity_type: v.quantity_type,
        sku: v.sku,
        price: v.price || finalPrice,
        compare_at_price: null,
        inventory_quantity: v.inventory_quantity,
        image_url: defaultImage,
      });
    }
  }

  // Batch insert products (in chunks of 25)
  console.log(`Inserting ${productsToInsert.length} products into Supabase...`);
  const chunkSize = 25;
  for (let i = 0; i < productsToInsert.length; i += chunkSize) {
    const chunk = productsToInsert.slice(i, i + chunkSize);
    const { error } = await supabase.from('products').upsert(chunk, { onConflict: 'handle' });
    if (error) {
      console.error(`Error inserting products chunk ${i}:`, error);
      throw error;
    }
    console.log(`Uploaded products ${i + 1} to ${Math.min(i + chunkSize, productsToInsert.length)}`);
  }

  // Batch insert variants (in chunks of 100)
  console.log(`Inserting ${variantsToInsert.length} variants into Supabase...`);
  const varChunkSize = 100;
  for (let i = 0; i < variantsToInsert.length; i += varChunkSize) {
    const chunk = variantsToInsert.slice(i, i + varChunkSize);
    const { error } = await supabase.from('product_variants').insert(chunk);
    if (error) {
      console.error(`Error inserting variants chunk ${i}:`, error);
      throw error;
    }
    console.log(`Uploaded variants ${i + 1} to ${Math.min(i + varChunkSize, variantsToInsert.length)}`);
  }

  console.log('✅ Migration completed successfully!');
}

migrate().catch(console.error);
