-- Vapstall Storefront: Supabase Database Schema
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/gcwxibvkfhajrvgvcvgv/sql

-- 1. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    handle TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description_html TEXT,
    vendor TEXT,
    category TEXT,
    tags TEXT[] DEFAULT '{}',
    price NUMERIC(10, 2) NOT NULL DEFAULT 0,
    compare_at_price NUMERIC(10, 2),
    image_url TEXT,
    alt_image_url TEXT,
    gallery_images TEXT[] DEFAULT '{}',
    seo_title TEXT,
    seo_description TEXT,
    rating NUMERIC(3, 1) DEFAULT 4.9,
    reviews_count INTEGER DEFAULT 25,
    in_stock BOOLEAN DEFAULT TRUE,
    is_out_of_stock BOOLEAN DEFAULT FALSE,
    badge TEXT,
    puffs TEXT,
    nicotine TEXT,
    flavors TEXT[] DEFAULT '{}',
    quantity_types TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Product Variants Table
CREATE TABLE IF NOT EXISTS public.product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_handle TEXT NOT NULL REFERENCES public.products(handle) ON DELETE CASCADE,
    flavor TEXT,
    quantity_type TEXT,
    sku TEXT,
    price NUMERIC(10, 2) NOT NULL DEFAULT 0,
    compare_at_price NUMERIC(10, 2),
    inventory_quantity INTEGER DEFAULT 100,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Indexes for High Performance Queries
CREATE INDEX IF NOT EXISTS idx_products_handle ON public.products(handle);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_vendor ON public.products(vendor);
CREATE INDEX IF NOT EXISTS idx_variants_product_handle ON public.product_variants(product_handle);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;

-- 5. Public Read Access (Storefront visitors can view all active products)
DROP POLICY IF EXISTS "Allow public read access on products" ON public.products;
CREATE POLICY "Allow public read access on products" 
ON public.products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read access on product_variants" ON public.product_variants;
CREATE POLICY "Allow public read access on product_variants" 
ON public.product_variants FOR SELECT USING (true);

-- 6. Insert/Update Access (for anon API key data seeding)
DROP POLICY IF EXISTS "Allow all for anon and service_role on products" ON public.products;
CREATE POLICY "Allow all for anon and service_role on products" 
ON public.products FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all for anon and service_role on product_variants" ON public.product_variants;
CREATE POLICY "Allow all for anon and service_role on product_variants" 
ON public.product_variants FOR ALL USING (true) WITH CHECK (true);
