import HeroSection from "../components/HeroSection";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";
import ReviewsPreview from "../components/ReviewsPreview";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Categories />
      <FeaturedProducts />
      <ReviewsPreview />
      <Footer />
    </>
  );
}