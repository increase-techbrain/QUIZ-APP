import HeroSection from "@/Component/HeroSection";
import Category from "./category/page";
import FeatureSection from "@/Component/FeatureSection";
import AboutSection from "@/Component/AboutSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <Category />

      <FeatureSection />

      <AboutSection />
    </main>
  );
}