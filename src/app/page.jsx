import Image from "next/image";
import Header from "./components/Header";
import Text from "./components/Text";
import HeroSection from "./components/HeroSection";
import Kind from "./components/Kind";
import Curate from "./components/Curate";
import IntroduceSection from "./components/IntroduceSection";
import Intent from "./components/Intent";
import Dispatch from "./components/Dispatch";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-w-screen min-h-screen bg-[#FDF9F1] m-auto p-0 h-full font-['Manrope'] text-[#444748] text-[11px]">
      <Header />
      <Text />
      <HeroSection />
      <Kind />
      <Curate />
      <div className="flex w-[90%] m-auto gap-4 border-b border-[#ECE8E0] pb-12">
        <IntroduceSection
          imgUrl="./cups.png"
          date="DESIGN  ·  5 MIN"
          title="On Deliberate Slowness in Modern Craftsmanship"
          text="Why the refusal to accelerate manual precision yields objects that
            age with…"
          director="ELENA ROSTOVA"
        />
        <IntroduceSection
          imgUrl="./desktop.png"
          date="CULTURE  ·  8 MIN"
          title="The Ephemeral Nature of Digital Archives"
          text="Examining bit rot, ephemeral storage clouds, and our delicate
            collective…"
          director="MARC CHEN"
        />
        <IntroduceSection
          imgUrl="./book.png"
          date="VISUALS  ·  4 MIN"
          title="Typography as Ambient Atmosphere"
          text="How kerning, ligature weight, and leading construct the subconscious
            acoustic…"
          director="ARIA LINDQVIST"
        />
        <IntroduceSection
          imgUrl="./house.png"
          date="TRAVEL  ·  6 MIN"
          title="Notes from a Hillside Studio in Kyoto"
          text="Reflections on timber joints, rainfall rhythm on copper gutters, and
            finding…"
          director="JULIAN VANCE"
        />
      </div>
      <Intent />
      <Dispatch />
      <Footer />
    </div>
  );
}
