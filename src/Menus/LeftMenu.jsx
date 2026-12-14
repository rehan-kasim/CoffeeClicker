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
    </div>
  )
}

export default LeftMenu;