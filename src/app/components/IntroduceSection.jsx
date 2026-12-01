const IntroduceSection = (props) => {
  return (
    <div className="w-[90%] m-auto font-sans">
      <div className="flex flex-col gap-4">
        <img src={props.imgUrl} alt="" />
        <p>{props.date}</p>
        <h2 className="font-['Newsreader'] text-[22px] tracking-[-0.11px]">
          {props.title}
        </h2>
        <p className="font-normal">{props.text}</p>
        <p>{props.director}</p>
      </div>
    </div>
  );
};

export default IntroduceSection;
