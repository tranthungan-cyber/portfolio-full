import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import EpisodesSection from "@/components/EpisodesSection";
import SummarySection from "@/components/SummarySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection />
      <IntroSection />
      <EpisodesSection />
      <SummarySection />
      <Footer />
    </main>
  );
}
