const Dispatch = () => {
  return (
    <div className="w-[90%] py-24 m-auto font-sans">
      <div className="w-[42%] m-auto text-center flex flex-col gap-4 text-[14px] font-semibold">
        <p>CORRESPONDENCE</p>
        <h3 className="text-[#1C1C17] font-['Newsreader'] text-[28px] font-medium">
          The Reading Dispatch
        </h3>
        <p>
          Receive selected unreleased essays, curatorial bibliographies, and
          typography notes directly into your mailbox.
        </p>
        <div className="w-full flex justify-between">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-[68%] px-4 py-3 font-thin focus:outline-0 border-b border-[#ECE8E0]"
          />
          <button className="w-[29%] py-3 border cursor-pointer hover:bg-[#A04028] hover:text-white active:bg-white active:text-[#1C1C17]">
            Subscribe
          </button>
        </div>
        <p className="font-medium">DISPATCHED FORTNIGHTLY. NO SPAM, EVER.</p>
      </div>
    </div>
  );
};

export default Dispatch;
