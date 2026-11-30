import Image from "next/image";
import Header from "./components/Header";
import Text from "./components/Text";
import HeroSection from "./components/HeroSection";

export default function Home() {
  return (
    <div className="min-w-screen min-h-screen bg-[#FDF9F1] m-0 p-0 w-100% h-full">
      <Header />
      <Text />
      <HeroSection />
    </div>
  );
}
