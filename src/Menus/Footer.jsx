import { useState } from 'react';
import '../index.css';

function Footer({ onReset }) {
  const [sure, setSure] = useState(false);

  const handleClick = () => {
    if (sure === false) {
      setSure(true);
    } else {
      onReset();
      setSure(false);
    }
  };

  return (
    <div className="scale-105 mt-5">
      <p
        onClick={handleClick}
        className="text-center underline cursor-pointer text-[#7a5a48] dark:text-[#cda993]"
      >
        {sure ? "Tap Again To Clear Your Progress." : "Start Over"}
      </p>

      <footer className="mt-2 text-center text-[#7a5a48] dark:text-[#cda993]">
        Made with <span className="text-red-400" aria-label="love">&#9829;</span> and lots of coffee
      </footer>
    </div>
  );
}

export default Footer;