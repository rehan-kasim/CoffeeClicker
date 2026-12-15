import '../index.css';
import { useState,useEffect } from 'react';

function Upgrade({ Name, PerSec, PerClick, Price, Beans, setBeans, setPerClick, setPerSec }) {
  
  let Value = "";
  let Amount = 0;

  const [Owned, setOwned] = useState(Number(localStorage.getItem("owned" + Name)) || 0);
  
  useEffect(() => {
    localStorage.setItem("owned" + Name, Owned);
  }, [Owned]);
  
  if (PerSec === 0) {
    Value = "Per Click";
    Amount = PerClick;
  }
  else if (PerClick === 0) {
    Value = "Per Second";
    Amount = PerSec;
  }

  Price = Math.ceil(Price * 1.15 ** (Owned));
  
  // Buyable or not function

  if (Beans >= Price) {
    return (
      <button
        onClick={() => {
          setOwned(Owned + 1)
          setPerSec(n => n + PerSec);
          setPerClick(n => n + PerClick);
          setBeans(Beans - Price);
        }}
        className="flex gap-3 items-center w-full text-left mt-2 px-3 py-2.5 border-3 border-line rounded-xl  bg-cream text-line cursor-pointer focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-caramel hover:-translate-y-0.5 focus:-translate-y-0.5 active:translate-y-0.5">
        <span className="flex-1 min-w-0">
          <b className="font-fredoka text-[17px] font-bold">{Name}</b><br></br>
          +{Amount} {Value} · owned {Owned}
        </span>
        <em className="not-italic font-fredoka text-xl font-semibold bg-caramel rounded-full px-2.5 py-0.75 whitespace-nowrap tabular-nums">
          {Price}
        </em>
      </button>
    )
  }

  else if (Beans < Price) {
    return (
      <button
        className="opacity-60 flex gap-3 items-center w-full cursor-not-allowed text-left mt-2 px-3 py-2.5 border-3 border-line rounded-xl  bg-cream text-line cursor-disabled focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-caramel">
        <span className="flex-1 min-w-0">
          <b className="font-fredoka text-[17px] font-bold">{Name}</b><br></br>
          +{Amount} {Value} · owned {Owned}
        </span>
        <em className="not-italic font-semibold font-fredoka text-xl bg-caramel rounded-full px-2.5 py-0.75 whitespace-nowrap tabular-nums">
          {Price}
        </em>
      </button>
    )
  }
}

export default Upgrade;