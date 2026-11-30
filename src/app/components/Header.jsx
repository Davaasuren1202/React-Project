const Header = () => {
  return (
    <div className="text-[#444748] border-b border-[#ECE8E0] px-6 py-4 flex justify-between items-center ">
      <div>
        <h2 className=" text-[#1C1C17] font-medium font-['Newsreader'] text-[28px]">
          The Monograph
        </h2>
      </div>
      <div className="flex gap-3 text-[16px]">
        <p>ESSAYS</p>
        <p>ARCHIVE</p>
        <p>ABOUT</p>
        <p>NEWSLETTER</p>
        <p>SEARCH</p>
      </div>
      <div>
        <p>ACCOUNT</p>
      </div>
    </div>
  );
};

export default Header;
