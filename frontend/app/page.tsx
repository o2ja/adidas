import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroBanner from "@/components/home/HeroBanner";
import CategoryGrid from "@/components/home/CategoryGrid";
import TrendingSection from "@/components/home/TrendingSection";
import BrandStory from "@/components/home/BrandStory";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner />
        <CategoryGrid />
        <TrendingSection />
        <BrandStory />
      </main>
      <Footer />
    </>
  );
}
