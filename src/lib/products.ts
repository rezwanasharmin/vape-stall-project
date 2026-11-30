import { supabase } from '@/lib/supabase';
import { Product } from '@/types';
import { allProductsList } from '@/data/allProducts';
import orderedSheetHandles from '@/data/orderedSheetHandles.json';

const handleOrderMap = new Map<string, number>(
  (orderedSheetHandles as string[]).map((h, i) => [h.toLowerCase(), i])
);

export function sortBySheetOrder(items: Product[]): Product[] {
  return [...items].sort((a, b) => {
    const oA = handleOrderMap.has(a.handle.toLowerCase()) ? handleOrderMap.get(a.handle.toLowerCase())! : 9999;
    const oB = handleOrderMap.has(b.handle.toLowerCase()) ? handleOrderMap.get(b.handle.toLowerCase())! : 9999;
    return oA - oB;
  });
}

export function mapDbProductToFrontend(p: any): Product {
  const price = Number(p.price) || 0;
  const comparePrice = p.compare_at_price ? Number(p.compare_at_price) : null;

  return {
    id: p.id || `prod-${p.handle}`,
    name: p.title || '',
    handle: p.handle || '',
    price: price,
    priceFormatted: `Dhs. ${price.toFixed(2)}`,
    comparePrice: comparePrice,
    comparePriceFormatted: comparePrice ? `Dhs. ${comparePrice.toFixed(2)}` : null,
    savingsFormatted: comparePrice && comparePrice > price ? `Save Dhs. ${(comparePrice - price).toFixed(2)}` : null,
    rating: Number(p.rating) || 4.9,
    reviewsCount: Number(p.reviews_count) || 28,
    image: p.image_url || '/images/products/shop-col-1-primary.png',
    altImage: p.alt_image_url || undefined,
    galleryImages: p.gallery_images && p.gallery_images.length > 0 ? p.gallery_images : [p.image_url],
    category: p.category || 'Disposable Vape',
    brand: p.vendor || 'Vape Stall',
    puffs: p.puffs || undefined,
    nicotine: p.nicotine || undefined,
    inStock: p.in_stock !== false,
    isOutOfStock: p.is_out_of_stock || false,
    flavors: Array.isArray(p.flavors) ? p.flavors : [],
    quantityTypes: Array.isArray(p.quantity_types) ? p.quantity_types : [],
    flavorImages: (() => {
      const map: Record<string, string> = { ...(p.flavor_images || {}) };
      if (Array.isArray(p.gallery_images) && Array.isArray(p.flavors)) {
        p.gallery_images.forEach((img: string) => {
          const lower = img.toLowerCase();
          p.flavors.forEach((flv: string) => {
            const cleanFlv = flv.toLowerCase().replace(/[^a-z0-9]/g, '');
            const cleanImg = lower.replace(/[^a-z0-9]/g, '');
            if (cleanImg.includes(cleanFlv)) {
              map[flv] = img;
            }
          });
        });
      }
      return map;
    })(),
    description: p.description_html || p.seo_description || '',
    badge: p.badge || undefined,
  };
}

/**
 * Fetch all products dynamically from Supabase
 * With graceful fallback to local data if network/offline
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*');

    if (error || !data || data.length === 0) {
      return sortBySheetOrder(allProductsList);
    }

    const mapped = data.map(mapDbProductToFrontend);
    return sortBySheetOrder(mapped);
  } catch (err) {
    console.error('Failed to fetch products from Supabase, using local fallback:', err);
    return sortBySheetOrder(allProductsList);
  }
}

/**
 * Fetch a single product by handle dynamically from Supabase
 */
export async function getProductByHandle(handle: string): Promise<{ product: Product | null; variants: any[] }> {
  try {
    const cleanHandle = handle.trim().toLowerCase();

    // 1. Fetch product
    const { data: productData, error: productError } = await supabase
      .from('products')
      .select('*')
      .eq('handle', cleanHandle)
      .maybeSingle();

    if (productError || !productData) {
      // Fallback search across local products
      const found = allProductsList.find(p => p.handle.toLowerCase() === cleanHandle) || null;
      return { product: found, variants: [] };
    }

    // 2. Fetch variants
    const { data: variantsData } = await supabase
      .from('product_variants')
      .select('*')
      .eq('product_handle', cleanHandle);

    return {
      product: mapDbProductToFrontend(productData),
      variants: variantsData || [],
    };
  } catch (err) {
    console.error('Failed to fetch product from Supabase:', err);
    const allLocal = [...localProducts, ...localShopProducts, ...localOfferProducts];
    const found = allLocal.find(p => p.handle.toLowerCase() === handle.toLowerCase()) || null;
    return { product: found, variants: [] };
  }
}
