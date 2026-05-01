import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/layout/HeroSection";
import SpinAgitation from "@/components/layout/SpinAgitation";
import AuthorityBridge from "@/components/layout/AuthorityBridge";
import Methodology from "@/components/layout/Methodology";
import SocialProofOAB from "@/components/layout/SocialProofOAB";
import FaqSection from "@/components/layout/FaqSection";
import BottomCTA from "@/components/layout/BottomCTA";
import LocationSection from "@/components/layout/LocationSection";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SpinAgitation />
        <AuthorityBridge />
        <Methodology />
        <SocialProofOAB />
        <FaqSection />
        <BottomCTA />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
