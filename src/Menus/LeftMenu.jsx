import '../index.css';
import logo from '../assets/coffee.png';
import { BeansPerClick, BeansPerSec } from '../components/Upgrade.jsx';

function LeftMenu({ setTotalBeans, totalBeans, beans, setBeans }) {
  return (
    <div className='text-center'>
      <p className='font-fredoka dark:text-[#fbe9dd] text-[#231f20] text-3xl font-bold'>Coffee Clicker</p>
      <p className='font-fredoka dark:text-[#fbe9dd] text-[#231f20] text-6xl m-3'>{beans}</p>
      <p>Beans · {BeansPerClick} per click · {BeansPerSec} per second</p>
      <p>{totalBeans}</p>
      <img src={logo}
        onClick={() => setBeans(beans + BeansPerClick) || setTotalBeans(totalBeans + BeansPerClick)}
        className=''></img>
    </div>
  )
}

export default LeftMenu;