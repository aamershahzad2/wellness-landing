import { Hero } from "@/components/sections/Hero";
import { ProductsGrid } from "@/components/sections/ProductsGrid";
import { WeightLoss } from "@/components/sections/WeightLoss";
import { ProductCarousel } from "@/components/sections/ProductCarousel";
import { ScienceNature } from "@/components/sections/ScienceNature";
import { FAQ } from "@/components/sections/FAQ";
import { HealthGuide } from "@/components/sections/HealthGuide";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductsGrid />
      <WeightLoss />
      <ProductCarousel />
      <ScienceNature />
      <FAQ />
      <HealthGuide />
    </>
  );
}
