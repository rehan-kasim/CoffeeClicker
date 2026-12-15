import '../index.css';
import Upgrade from '../components/Upgrade.jsx';

function RightMenu({ beans, setBeans, setPerClick, setPerSec }) {
  const SharedVars = { Beans: beans, setBeans: setBeans, setPerClick: setPerClick, setPerSec: setPerSec }
  return (
    <section className="bg-roast text-on-roast border-[3px] border-line rounded-[20px] p-4 w-130">
      <h2 className="text-onroast m-0 mb-3.5 font-fredoka text-3xl font-bold">Cafe menu</h2>
      <Upgrade Name="Stronger beans" PerSec={0} PerClick={1} Price={15} {...SharedVars}></Upgrade>
      <Upgrade Name="Drip machine" PerSec={1} PerClick={0} Price={50} {...SharedVars}></Upgrade>
      <Upgrade Name="Barista" PerSec={0} PerClick={100} Price={1500} {...SharedVars}></Upgrade>
      <Upgrade Name="Espresso Bar" PerSec={100} PerClick={0} Price={5000} {...SharedVars}></Upgrade>
      <Upgrade Name="Golden Porta Filter" PerSec={0} PerClick={10000} Price={150000} {...SharedVars}></Upgrade>
      <Upgrade Name="10k Coffee Shots" PerSec={10000} PerClick={0} Price={500000} {...SharedVars}></Upgrade>
    </section>
  )
}

export default RightMenu;