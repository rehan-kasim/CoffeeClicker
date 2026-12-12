import './index.css';
import { useState } from 'react';
import { Beans, BeansPerSec, BeansPerClick } from '../GlobalVars.jsx';

function Upgrade({ Name, PerSec, PerClick, Price }) {

  let Value = "";
  let Amount = 0;

  const [Owned, setOwned] = useState(0);
  
  if (PerSec === 0) {
    Value = "Per Click";
    Amount = PerClick;
  }
  else if (PerClick === 0) {
    Value = "Per Second";
    Amount = PerSec;
  }
  
  return (
    <button
      onClick={() => {
        setOwned(Owned + 1)
        BeansPerSec += PerSec;
        BeansPerClick += PerClick;
        Beans -= Price;
      }}
      className="flex gap-3 items-center w-full text-left mt-2 px-3 py-2.5 border-3 border-line rounded-xl bg-cream text-line cursor-pointer disabled:opacity-[.55] disabled:cursor-not-allowed focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-caramel">
      <span className="flex-1 min-w-0">
        <b className="font-fredoka text-[17px] font-bold">{Name}</b><br></br>
          +{Amount} {Value} · owned {Owned}
      </span>
      <em className="not-italic font-extrabold bg-caramel rounded-full px-2.5 py-0.75 whitespace-nowrap tabular-nums">
        {Price}
      </em>
    </button>
  )
}

export default Upgrade;