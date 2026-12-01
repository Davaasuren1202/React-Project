const Kind = () => {
  return (
    <div className=" w-[90%] m-auto flex justify-between border-b border-[#ECE8E0] py-2.5">
      <p>INDEX CATEGORIES</p>
      <div className="flex gap-6">
        <IndexCategory text="ALL" />
        <IndexCategory text="DESIGN SYSTEMS" />
        <IndexCategory text="ARCHITECTURE" />
        <IndexCategory text="PHILOSOPHY" />
        <IndexCategory text="CULTURE" />
        <IndexCategory text="OBSERVATIONS" />
      </div>
    </div>
  );
};

export default Kind;

const IndexCategory = (props) => {
  return (
    <p className="hover:underline underline-offset-4 hover:text-[#A04028] cursor-pointer">
      {props.text}
    </p>
  );
};
