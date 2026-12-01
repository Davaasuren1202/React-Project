const Footer = () => {
  return (
    <div className="w-full border-t border-[#ECE8E0] mt-10npm bg-[#f7f1e4] font-sans">
      <div className="w-[90%] m-auto py-10 text-[14px] flex justify-between">
        <div className="w-[30%] flex flex-col gap-2.5">
          <h3 className="font-['Newsreader'] text-[22px]">The Monograph</h3>
          <p>
            An independent editorial quarterly exploring long-form architectural
            essays, continental criticism, and contemporary aesthetics.
          </p>
        </div>
        <div className="w-[30%] font-medium flex flex-col gap-2.5">
          <p>CURATED INQUIRIES</p>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
            <div className="bg-[#E6E2DB] text-center p-1.5 rounded-sm">
              Architectural Theory
            </div>
            <div className="bg-[#E6E2DB] text-center p-1.5 rounded-sm">
              Continental Philosophy
            </div>
            <div className="bg-[#E6E2DB] text-center p-1.5 rounded-sm">
              Print Culture
            </div>
            <div className="bg-[#E6E2DB] text-center p-1.5 rounded-sm">
              Typography
            </div>
            <div className="bg-[#E6E2DB] text-center p-1.5 rounded-sm">
              Spatial Poetics
            </div>
          </div>
        </div>
        <div className="w-[33%] flex flex-col gap-2.5">
          <p className="font-medium">THE READING DISPATCH</p>
          <p>
            Bi-weekly long-form selections and archival marginalia delivered to
            your inbox.
          </p>
          <div className="">
            <input
              type="email"
              placeholder="Your email address"
              className="w-[72%] bg-white px-2.5 py-2.5 border mr-1.5 border-[#C4C7C7]"
            />
            <button className="bg-black text-white px-2.5 py-2 cursor-pointer hover:bg-[#A04028] active:bg-black">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <div className="w-[90%] m-auto flex justify-between border-t border-[#ECE8E0] items-center py-10 font-semibold">
        <p>© 2025 The Monograph Publishing Group. All rights reserved.</p>
        <div className="flex gap-3">
          <p className="cursor-pointer hover:text-[#A04028]">Colophon</p>
          <p className="cursor-pointer hover:text-[#A04028]">Index</p>
          <p className="cursor-pointer hover:text-[#A04028]">Syndication</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
