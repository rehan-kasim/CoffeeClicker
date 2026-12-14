import '../index.css';

function Footer({ setBeans }) {
  return (
    <div className="scale-105 mt-5">
      <p onClick={() => setBeans(0)}
        className='text-center underline cursor-pointer text-[#7a5a48] dark:text-[#cda993]'>
        Start Over
      </p>

      <footer className="mt-2 text-center text-[#7a5a48] dark:text-[#cda993]">
        Made with <span className="text-red-400" aria-label="love">&#9829;</span> and lots of coffee
      </footer>
    </div>
  )
}

export default Footer;