import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksAndRegistration } from "@/components/HowItWorksAndRegistration";
import { Navbar } from "@/components/Navbar";
import { PlatformShowcase } from "@/components/PlatformShowcase";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <PlatformShowcase />
        <HowItWorksAndRegistration />
      </main>
      <Footer />
    </div>
  );
}
