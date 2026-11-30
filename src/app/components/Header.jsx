const Header = () => {
  return (
    <div className="text-[#444748] border-b border-[#ECE8E0]">
      <div className="w-[90%] m-auto flex justify-between items-center text-[16px]  py-4 ">
        <div>
          <h2 className=" text-[#1C1C17] font-['Newsreader'] text-[28px]">
            The Monograph
          </h2>
        </div>
        <div className="flex gap-3">
          <p className="hover:text-[#A04028] hover:border-b cursor-pointer active:text-[#444748]">
            ESSAYS
          </p>
          <p className="hover:text-[#A04028] hover:border-b cursor-pointer active:text-[#444748]">
            ARCHIVE
          </p>
          <p className="hover:text-[#A04028] hover:border-b cursor-pointer active:text-[#444748]">
            ABOUT
          </p>
          <p className="hover:text-[#A04028] hover:border-b cursor-pointer active:text-[#444748]">
            NEWSLETTER
          </p>
          <p className="hover:text-[#A04028] hover:border-b cursor-pointer active:text-[#444748]">
            SEARCH
          </p>
        </div>
        <div>
          <p className="cursor-pointer hover:text-[#A04028] hover:border-b active:text-[#444748]">
            ACCOUNT
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
