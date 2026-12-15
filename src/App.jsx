import './index.css';
import { useState,useEffect } from 'react';
import RightMenu from './Menus/RightMenu.jsx';
import Footer from './Menus/Footer.jsx';
import LeftMenu from './Menus/LeftMenu.jsx';

function App() {
  const [beans, setBeans] = useState(0);
  const [totalBeans, setTotalBeans] = useState(beans);
  const [perClick, setPerClick] = useState(1);
  const [perSec, setPerSec] = useState(0);
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBeans(beans => beans + perSec);
      setTotalBeans(totalBeans => totalBeans + perSec);
    }, 1000);
  
    return () => clearInterval(timer);
  }, [perSec]);

  function resetGame() {
    setBeans(0);
    setTotalBeans(0);
    setPerClick(1);
    setPerSec(0);
    setResetCount(resetCount + 1);
  }
  
  return (
    <div className="px-10 py-10">
      <div className="flex flex-row flex-wrap justify-center items-start gap-8 w-full max-w-300 mx-auto">
        <LeftMenu setTotalBeans={setTotalBeans} totalBeans={totalBeans} beans={beans} setBeans={setBeans} perClick={perClick} perSec={perSec}></LeftMenu>
        <RightMenu key={resetCount} beans={beans} setBeans={setBeans} setPerClick={setPerClick} setPerSec={setPerSec}></RightMenu>
      </div>
      <Footer onReset={resetGame}></Footer>
    </div>
  )
}

export default App;