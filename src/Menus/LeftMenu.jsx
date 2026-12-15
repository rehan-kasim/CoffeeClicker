import '../index.css';
import logo from '../assets/coffee.png';
import { BeansPerClick, BeansPerSec } from '../components/Upgrade.jsx';
import { useState } from 'react';

function LeftMenu({ setTotalBeans, totalBeans, beans, setBeans }) {

  let rank;
  let nextRank;
  let start;
  let goal;
  
  const [clicks, setClicks] = useState(0);

  if (totalBeans >= 1000000) {
    rank = "Bean overlord"; nextRank = ""; start = 0; goal = 1000000;
  } else if (totalBeans >= 100000) {
    rank = "Caffeine empire"; nextRank = "Bean overlord"; start = 100000; goal = 1000000;
  } else if (totalBeans >= 10000) {
    rank = "Coffee chain"; nextRank = "Caffeine empire"; start = 10000; goal = 100000;
  } else if (totalBeans >= 1000) {
    rank = "Corner cafe"; nextRank = "Coffee chain"; start = 1000; goal = 10000;
  } else if (totalBeans >= 100) {
    rank = "Home brewer"; nextRank = "Corner cafe"; start = 100; goal = 1000;
  } else if (totalBeans >= 0) {
    rank = "Newbie"; nextRank = "Home brewer"; start = 0; goal = 100;
  }

  let percent = (totalBeans - start) / (goal - start) * 100;
  if (percent > 100) percent = 100;
  
  return (
    <div className='text-center mr-10'>
      <p className='font-fredoka dark:text-[#fbe9dd] text-[#231f20] text-3xl font-bold'>Coffee Clicker</p>
      <p className='font-fredoka dark:text-[#fbe9dd] text-[#231f20] text-6xl m-3'>{beans}</p>
      <p className='text-[#7a5a48] dark:text-[#cda993]'>Beans · {BeansPerClick} per click · {BeansPerSec} per second</p>
      <div className='relative mt-3 h-90 w-90 flex justify-center items-center rounded-full bg-cream'>
        <img src={logo}
          onClick={() => setBeans(beans + BeansPerClick) || setTotalBeans(totalBeans + BeansPerClick)  || setClicks(clicks + 1)}
          className='h-75 w-75 object-contain cursor-pointer scale-170 active:-rotate-6 active:scale-165 transition-all duration-100'></img>
        {clicks > 0 && <span key={clicks} className='pop'>+{BeansPerClick}</span>}
      </div>
      <p className='dark:text-[#fbe9dd] text-[#231f20] mt-3 font-bold'>{rank}</p>
      <div className='w-70 h-3 mx-auto my-2 rounded-full border-2 border-[#231f20] bg-white overflow-hidden'>
        <div className='h-full bg-caramel' style={{ width: percent + "%" }}></div>
      </div>
      <p className='dark:text-[#fbe9dd] text-[#231f20]'>{nextRank ? (goal - totalBeans) + " more cups to " + nextRank : "Top rank reached"}</p>
    </div>
  )
}

export default LeftMenu;