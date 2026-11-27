import React from 'react';
import { HeroSlider } from '@/components/home/HeroSlider';
import { FeaturesBar } from '@/components/home/FeaturesBar';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ProductSection } from '@/components/home/ProductSection';
import { NewArrivalsSection } from '@/components/home/NewArrivalsSection';
import { BrandsSection } from '@/components/home/BrandsSection';
import { MostPopularSection } from '@/components/home/MostPopularSection';
import { PromoBanner } from '@/components/home/PromoBanner';
import { TopRatedSection } from '@/components/home/TopRatedSection';
import { WellnessSection } from '@/components/home/WellnessSection';
import { FAQSection } from '@/components/home/FAQSection';
import { OfficialStatusSection } from '@/components/home/OfficialStatusSection';
import { InsightsSection } from '@/components/home/InsightsSection';
import { getProducts } from '@/lib/products';
import {
  products as fallbackProducts,
  newArrivalProducts as fallbackNewArrivals,
  mostPopularProducts as fallbackMostPopular,
  topRatedProducts as fallbackTopRated,
} from '@/data/products';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const dbProducts = await getProducts();
  const hasDb = dbProducts && dbProducts.length > 10;

  // Dynamically slice real products from Supabase database
  const mainProducts = hasDb ? dbProducts.slice(0, 8) : fallbackProducts;
  const newArrivals = hasDb ? dbProducts.slice(8, 16) : fallbackNewArrivals;
  const mostPopular = hasDb ? dbProducts.slice(16, 24) : fallbackMostPopular;
  const topRated = hasDb ? dbProducts.slice(24, 32) : fallbackTopRated;

  return (
    <div>
      <HeroSlider />
      <CategoryGrid />
      <FeaturesBar />
      <ProductSection products={mainProducts} />
      <NewArrivalsSection products={newArrivals} />
      <BrandsSection />
      <MostPopularSection products={mostPopular} />
      <PromoBanner />
      <TopRatedSection products={topRated} />
      <WellnessSection />
      <FAQSection />
      <OfficialStatusSection />
      <InsightsSection />
    </div>
  );
}
