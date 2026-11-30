import Image from "next/image";
import Header from "./components/Header";
import Text from "./components/Text";
import HeroSection from "./components/HeroSection";
import IntroduceSection from "./components/IntroduceSection";
import Intent from "./components/Intent";
import Dispatch from "./components/Dispatch";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDF9F1] m-auto p-0 h-full font-['Manrope'] max-w-7xl text-[#444748] text-[11px]">
      <Header />
      <Text />
      <HeroSection />
      <IntroduceSection />
      <Intent />
      <Dispatch />
      <Footer />
    </div>
  );
}
