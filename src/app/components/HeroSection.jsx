const HeroSection = () => {
  return (
    <div className="w-[90%] m-auto">
      <div className="flex  text-[#444748] py-12 gap-[100px]">
        <div className="">
          <p className="text-[11px]">
            <span className="text-[#A04028]">ARCHITECTURE & THOUGHT </span>—
            LEAD ESSAY
          </p>
          <h2 className="text-[#1C1C17] font-medium font-['Newsreader'] text-[56px] tracking-[-1.12px]">
            The Quiet Architecture of Solitude: Designing Spaces for
            Contemplation
          </h2>
          <p className="text-[19px] tracking-[-0.09px] py-6 border-b border-[#ECE8E0]">
            An exploration of how intentional silence, daylight, and unadorned
            surfaces shape our capacity for deep reflection in an increasingly
            noisy world.
          </p>
          <div className="py-3 flex justify-between text-[11px]">
            <p>JULIAN VANCE  ·  OCT 14, 2024  ·  7 MIN READ</p>
            <p>
              READ ESSAY <span>→</span>
            </p>
          </div>
        </div>
        <div className="w-[70%] text-[11px] flex flex-col gap-[10px] ">
          <img
            //   src="https://i.postimg.cc/BQCgJhZK/49ca73a086fe1454a13c0c297914d97293f18baf.jpg"
            src="https://i.postimg.cc/T2B8r3n4/room.png"
            alt=""
          />
          <p>Plate I. — Sanctuary of Saint-Pierre, Firminy.</p>
        </div>
      </div>
      <div className="text-[11px] text-[#444748] flex justify-between border-b border-[#ECE8E0] py-[10px]">
        <p>INDEX CATEGORIES</p>
        <div className="flex gap-[24px]">
          <p>ALL</p>
          <p>DESIGN SYSTEMS</p>
          <p>ARCHITECTURE</p>
          <p>PHILOSOPHY</p>
          <p>CULTURE</p>
          <p>OBSERVATIONS</p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
