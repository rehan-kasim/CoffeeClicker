import './index.css';
import { useState,useEffect } from 'react';
import RightMenu from './Menus/RightMenu.jsx';
import Footer from './Menus/Footer.jsx';
import LeftMenu from './Menus/LeftMenu.jsx';
import { BeansPerSec } from './components/Upgrade.jsx';

function App() {
  const [beans, setBeans] = useState(0);
  const [totalBeans, setTotalBeans] = useState(beans);

  useEffect(() => {
    const timer = setInterval(() => {
      setBeans(beans => beans + BeansPerSec);
      setTotalBeans(totalBeans => totalBeans + BeansPerSec);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="px-10 py-10">
      <div className="flex flex-row flex-wrap justify-center items-start gap-8 w-full max-w-300 mx-auto">
        <LeftMenu setTotalBeans={setTotalBeans} totalBeans={totalBeans} beans={beans} setBeans={setBeans}></LeftMenu>
        <RightMenu beans={beans} setBeans={setBeans}></RightMenu>
      </div>
      <Footer setBeans={setBeans}></Footer>
    </div>
  )
}

export default App;