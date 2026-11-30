const IntroduceSection = () => {
  return (
    <div className="w-[90%] m-auto py-10 border-b border-[#ECE8E0] font-sans">
      <div className="border-b border-[#ECE8E0] flex justify-between">
        <h4 className=" text-[#1C1C17] font-['Newsreader'] text-[22px]">
          Curated Monographs
        </h4>
        <p>4 READINGS</p>
      </div>
      <div className="flex mt-10 gap-6">
        <div className="flex flex-col gap-1.5 ">
          <img src="./cups.png" alt="" />
          <p>DESIGN  ·  5 MIN</p>
          <h4 className="font-['Newsreader'] font-[22px] tracking-[-0.11px]">
            On Deliberate Slowness in Modern Craftsmanship
          </h4>
          <p className="font-normal">
            Why the refusal to accelerate manual precision yields objects that
            age with…
          </p>
          <p>ELENA ROSTOVA</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <img src="./desktop.png" alt="" />
          <p>CULTURE  ·  8 MIN</p>
          <h4 className="font-['Newsreader'] font-[22px] tracking-[-0.11px]">
            The Ephemeral Nature of Digital Archives
          </h4>
          <p className="font-normal">
            Examining bit rot, ephemeral storage clouds, and our delicate
            collective…
          </p>
          <p>MARC CHEN</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <img src="./book.png" alt="" />
          <p>VISUALS  ·  4 MIN</p>
          <h4 className="font-['Newsreader'] font-[22px] tracking-[-0.11px]">
            Typography as Ambient Atmosphere
          </h4>
          <p className="font-normal">
            How kerning, ligature weight, and leading construct the subconscious
            acoustic…
          </p>
          <p>ARIA LINDQVIST</p>
        </div>
        <div className="flex flex-col gap-1.5 ">
          <img src="./house.png" alt="" />
          <p>TRAVEL  ·  6 MIN</p>
          <h4 className="font-['Newsreader'] font-[22px] tracking-[-0.11px]">
            Notes from a Hillside Studio in Kyoto
          </h4>
          <p className="font-normal">
            Reflections on timber joints, rainfall rhythm on copper gutters, and
            finding…
          </p>
          <p>JULIAN VANCE</p>
        </div>
      </div>
    </div>
  );
};

export default IntroduceSection;
