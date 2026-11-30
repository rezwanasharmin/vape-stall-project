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

  // Dynamically slice real products according to client layout specifications:
  // - Best Selling: 4 cards
  // - New Arrivals: 8 cards
  // - Most Popular: 4 cards
  // - Top Rated: 4 cards
  const mainProducts = hasDb ? dbProducts.slice(0, 4) : fallbackProducts.slice(0, 4);
  const newArrivals = hasDb ? dbProducts.slice(4, 12) : fallbackNewArrivals.slice(0, 8);
  const mostPopular = hasDb ? dbProducts.slice(12, 16) : fallbackMostPopular.slice(0, 4);
  const topRated = hasDb ? dbProducts.slice(16, 20) : fallbackTopRated.slice(0, 4);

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
