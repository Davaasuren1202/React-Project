import Image from "next/image";
import Header from "./components/Header";
import Text from "./components/Text";
import HeroSection from "./components/HeroSection";
import IntroduceSection from "./components/IntroduceSection";

export default function Home() {
  return (
    <div className="min-w-screen min-h-screen bg-[#FDF9F1] m-0 p-0 w-100% h-full font-['Manrope']">
      <Header />
      <Text />
      <HeroSection />
      <IntroduceSection />
    </div>
  );
}
