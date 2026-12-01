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
          <MenuItem text="ESSAYS" />
          <MenuItem text="ARCHIVE" />
          <MenuItem text="NEWSLETTER " />
          <MenuItem text="SEARCH" />
        </div>
        <div>
          <MenuItem text="ACCOUNT" />
        </div>
      </div>
    </div>
  );
};

export default Header;

const MenuItem = (props) => {
  return (
    <p className="transition-transform duration-300 hover:scale-105 hover:text-[#A04028] cursor-pointer active:text-[#444748]">
      {props.text}
    </p>
  );
};
