import '../index.css';
import logo from '/public/coffee.png';

function LeftMenu({ beans, setBeans }) {
  return (
    <div className='text-center'>
      <p className='font-fredoka dark:text-[#fbe9dd] text-[#231f20] text-3xl font-bold'>Coffee Clicker</p>
      <p className='font-fredoka dark:text-[#fbe9dd] text-[#231f20] text-6xl m-3'>{beans}</p>
      <img src={logo}
        onClick={() => setBeans(beans + 1)}
        className=''></img>
    </div>
  )
}

export default LeftMenu;