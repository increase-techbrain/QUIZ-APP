import HeroSection from "@/Component/HeroSection";
import Category from "./category/page";
import FeatureSection from "@/Component/FeatureSection";
import AboutSection from "@/Component/AboutSection";
import SignupConfirmationRedirect from "@/Component/SignupConfirmationRedirect";

export default function Home() {
  return (
    <main>
      <SignupConfirmationRedirect />
      <HeroSection />

      <Category />

      <FeatureSection />

      <AboutSection />
    </main>
  );
}