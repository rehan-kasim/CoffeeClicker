import './index.css';
import { useState } from 'react';
import RightMenu from './Menus/RightMenu.jsx';
import Footer from './Menus/Footer.jsx';

function App() {
  const [beans, setBeans] = useState(100000);

  return (
    <div>
      <p>Beans: {beans}</p>
      <RightMenu Beans={beans} setBeans={setBeans}></RightMenu>
      <Footer setBeans={setBeans}></Footer>
    </div>
  )
}

export default App;