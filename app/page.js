import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import TrendingPlants from "@/components/TrendingPlants";
import TopSellingPlants from "@/components/TopSellingPlants";
import CustomerReviews from "@/components/CustomerReviews";
import O2Plants from "@/components/O2Plants";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Shared background: ONE continuous photo behind Hero + Trending Plants,
          exactly as in Figma (the layer there is 1728x2592, Top: -125px).
          IMPORTANT: replace /public/hero-plant.png with the image EXPORTED
          directly from that Figma layer (Export button in the right panel),
          not the raw Unsplash source — the raw photo has a different aspect
          ratio and proportions than what Figma actually cropped/placed. */}
      <div className="relative" style={{ background: "#0d160d", minHeight: "2000px" }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/hero-plant.png')",
            backgroundSize: "cover",
            backgroundPosition: "center -125px", // mirrors Figma's Top: -125px offset
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,18,8,0.95) 0%, rgba(8,18,8,0.45) 45%, rgba(8,18,8,0.55) 100%)",
          }}
        />
        <div className="relative">
          <HeroBanner />
          <TrendingPlants />
        </div>
      </div>

      <TopSellingPlants />
      <CustomerReviews />
      <O2Plants />
      <Footer />
    </main>
  );
}