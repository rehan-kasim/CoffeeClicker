import '../index.css';
import Upgrade from '../components/Upgrade.jsx';

function RightMenuContainer() {
  return (
    <section className="bg-roast text-on-roast border-[3px] border-line rounded-[20px] p-4">
      <h2 className="text-onroast m-0 mb-3.5 font-fredoka text-3xl font-bold">Cafe menu</h2>
      <Upgrade Name="Stronger beans" PerSec={0} PerClick={1} Price={15}></Upgrade>
      <Upgrade Name="Drip machine" PerSec={1} PerClick={0} Price={50}></Upgrade>
      <Upgrade Name="Barista" PerSec={0} PerClick={100} Price={1500}></Upgrade>
      <Upgrade Name="Espresso Bar" PerSec={100} PerClick={0} Price={5000}></Upgrade>
      <Upgrade Name="Golden Porta Filter" PerSec={0} PerClick={10000} Price={150000}></Upgrade>
      <Upgrade Name="10k Coffee Shots" PerSec={10000} PerClick={0} Price={500000}></Upgrade>
    </section>
  )
}

function RightMenu() {
  return (
    <RightMenuContainer></RightMenuContainer>
  )
}

export default RightMenu;