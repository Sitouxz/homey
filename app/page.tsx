import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import FeaturedListingsSection from "@/components/FeaturedListingsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SearchBar />
        <FeaturedListingsSection />
      </main>
      <Footer />
    </div>
  );
}
