import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

const Navbar = ({setShowLogin}) => {

  const [menu,setMenu] = useState("home")

  const {getTotalCartAmount,token,setToken} = useContext(StoreContext)


  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/")
  }

  useEffect(() => {
    const toggle = document.getElementById('visual-toggle');

    // Function to apply the stored mode preference
    function applyModePreference() {
      const mode = localStorage.getItem('mode');
      if (mode === 'light') {
        toggle.checked = true;
        document.body.classList.add('lightcolors');
        document.getElementById('visual-toggle-button').classList.add('lightmode');
      } else {
        toggle.checked = false;
        document.body.classList.remove('lightcolors');
        document.getElementById('visual-toggle-button').classList.remove('lightmode');
      }
    }

    // Call the function to apply the mode preference on page load
    applyModePreference();

    toggle.addEventListener('change', function() {
      if (toggle.checked) {
        localStorage.setItem('mode', 'light');
        document.body.classList.add('lightcolors');
        document.getElementById('visual-toggle-button').classList.add('lightmode');
      } else {
        localStorage.setItem('mode', 'dark');
        document.body.classList.remove('lightcolors');
        document.getElementById('visual-toggle-button').classList.remove('lightmode');
      }
    });
  }, []); // Empty dependency array to run the effect only once

  return (
    <div className='py-5 flex justify-between items-center'>
        <Link to='/'><img src={assets.logo} alt="" className='logo w-[150px] max-[1050px]:w-[140px] max-[900px]:w-[120px]' /></Link>
        <ul className="flex list-none gap-5 text-[#49557e] text-lg max-[1050px]:gap-5 max-[1050px]:text-[17px] max-[900px]:gap-[15px] max-[900px]:text-base max-[750px]:hidden">
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"pb-0.5 border-b-2 border-[#49557e] cursor-pointer":"cursor-pointer"}>Home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"pb-0.5 border-b-2 border-[#49557e] cursor-pointer":"cursor-pointer"}>Menu</a>
        <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"pb-0.5 border-b-2 border-[#49557e] cursor-pointer":"cursor-pointer"}>Mobile App</a>
        <a href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"pb-0.5 border-b-2 border-[#49557e] cursor-pointer":"cursor-pointer"}>Contact Us</a>
        </ul>
        <div className="flex items-center gap-10 max-[1050px]:gap-[30px] max-[900px]:gap-5">
        <div className='py-5 flex justify-between items-center'>
        <label htmlFor="visual-toggle" id="visual-toggle-button" className='w-[37px] h-[37px] flex items-center justify-center relative border border-[var(--border-color)] rounded-[5px] cursor-pointer'>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-[25px] opacity-0 transition-all duration-300 sun-svg" viewBox="0 0 24 24"><g fill="#f1bd00"><circle r="5" cy="12" cx="12"></circle><path d="m21 13h-1a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2zm-17 0h-1a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2zm13.66-5.66a1 1 0 0 1 -.66-.29 1 1 0 0 1 0-1.41l.71-.71a1 1 0 1 1 1.41 1.41l-.71.71a1 1 0 0 1 -.75.29zm-12.02 12.02a1 1 0 0 1 -.71-.29 1 1 0 0 1 0-1.41l.71-.66a1 1 0 0 1 1.41 1.41l-.71.71a1 1 0 0 1 -.7.24zm6.36-14.36a1 1 0 0 1 -1-1v-1a1 1 0 0 1 2 0v1a1 1 0 0 1 -1 1zm0 17a1 1 0 0 1 -1-1v-1a1 1 0 0 1 2 0v1a1 1 0 0 1 -1 1zm-5.66-14.66a1 1 0 0 1 -.7-.29l-.71-.71a1 1 0 0 1 1.41-1.41l.71.71a1 1 0 0 1 0 1.41 1 1 0 0 1 -.71.29zm12.02 12.02a1 1 0 0 1 -.7-.29l-.66-.71a1 1 0 0 1 1.36-1.36l.71.71a1 1 0 0 1 0 1.41 1 1 0 0 1 -.71.24z"></path></g></svg>

            <svg xmlns="http://www.w3.org/2000/svg" className="w-[13px] absolute transition-all duration-300 moon-svg" fill="#f9ba48" viewBox="0 0 384 512"><path d="m223.5 32c-123.5 0-223.5 100.3-223.5 224s100 224 223.5 224c60.6 0 115.5-24.2 155.8-63.4 5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6-96.9 0-175.5-78.8-175.5-176 0-65.8 36-123.1 89.3-153.3 6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"></path></svg>
            <input type="checkbox" className="appearance-none hidden" id="visual-toggle"/>
        </label>
      </div>
            <div className="relative">
                <Link to='/cart'><img className='basketlogo max-[1050px]:w-[22px] max-[900px]:w-5' src={assets.basket_icon} alt="" /></Link>
                <div className={getTotalCartAmount()===0?"":"absolute min-w-[10px] min-h-[10px] bg-[tomato] rounded-[5px] -top-2 -right-2"}></div>
            </div>
            {!token?<button className='signbutton bg-transparent text-[15px] text-[#49557e] border border-[tomato] py-2.5 px-[30px] rounded-[50px] cursor-pointer transition-all duration-300 hover:bg-[#fff4f2] max-[1050px]:py-2 max-[1050px]:px-[25px] max-[900px]:py-[7px] max-[900px]:px-5 max-[900px]:text-[15px]' onClick={()=>setShowLogin(true)}>Sign In</button>
            :<div className='relative navbar-profile group'>
              <img src={assets.profile_icon} className='white-filter' alt="" />
              <ul className="absolute hidden right-0 z-[1] group-hover:flex group-hover:flex-col group-hover:gap-2.5 group-hover:bg-[#fff2ef] group-hover:py-3 group-hover:px-6 group-hover:rounded group-hover:border group-hover:border-[tomato] group-hover:outline group-hover:outline-2 group-hover:outline-white list-none">
                <li onClick={()=>navigate('/myorders')} className='flex items-center gap-2.5 cursor-pointer hover:text-[tomato]'><img src={assets.bag_icon} alt="" className='w-5' /><p>Orders</p></li>
                <hr />
                <li onClick={logout} className='flex items-center gap-2.5 cursor-pointer hover:text-[tomato]'><img src={assets.logout_icon} alt="" className='w-5' /><p>Logout</p></li>
              </ul>
              </div>}
        </div>
    </div>
  )
}

export default Navbar