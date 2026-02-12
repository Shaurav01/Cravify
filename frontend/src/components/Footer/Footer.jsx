import React from 'react'
import { assets } from '../../assets/assets'


const Footer = () => {
  return (
    <div className='flex flex-col items-center gap-5 px-[8vw] py-5 pt-20 mt-[100px] text-[#d9d9d9] bg-[#323232]' id='footer'>
      <div className="w-full grid grid-cols-[2fr_1fr_1fr] gap-20 max-[750px]:flex max-[750px]:flex-col max-[750px]:gap-[35px]">
        <div className="flex flex-col items-start gap-5">
            <img className='[.lightcolors_&]:filter-none [:root_&]:filter-[var(--logos-filter)]' src={assets.logo} alt="" />
            <p>This website is just for my portfolio, it's not a real website.</p>
            <div className="[&_img]:cursor-pointer [&_img]:w-10 [&_img]:mr-[15px]">
            <img src={assets.facebook_icon} alt="" />
              <img src={assets.twitter_icon} alt="" />
              <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="flex flex-col items-start gap-5">
            <h2 className="text-white">Cravify</h2>
            <ul>
              <li className="list-none mb-2.5 cursor-pointer">Home</li>
              <li className="list-none mb-2.5 cursor-pointer">About us</li>
              <li className="list-none mb-2.5 cursor-pointer">Delivery</li>
              <li className="list-none mb-2.5 cursor-pointer">Privacy Policy</li>
            </ul>
        </div>
        <div className="flex flex-col items-start gap-5">
            <h2 className="text-white">GET IN TOUCH</h2>
            <ul>
              <li className="list-none mb-2.5 cursor-pointer">+1-212-456-7890</li>
              <li className="list-none mb-2.5 cursor-pointer">contact@cravify.com</li>
            </ul>
        </div>
      </div>
      <hr className="w-full h-0.5 my-5 bg-gray-500 border-none"/>
      <p className='max-[750px]:text-center'>Copyright 2024 © Cravify.com - All rights reserved.</p>
    </div>
  )
}

export default Footer