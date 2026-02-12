import React from 'react'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='mx-auto mt-[100px] text-center font-medium text-[clamp(20px,3vw,3vw)]' id='app-download'>
        <p className='text-white dark:text-white light:text-black'>For Better Experience Download <br /> Cravify App</p>
        <div className="flex justify-center gap-[clamp(10px,2vw,2vw)] mt-10">
            <img src={assets.play_store} alt="" className='w-[clamp(120px,30vw,180px)] transition-transform duration-500 cursor-pointer hover:scale-105' />
            <img src={assets.app_store} alt="" className='w-[clamp(120px,30vw,180px)] transition-transform duration-500 cursor-pointer hover:scale-105' />
        </div>
    </div>
  )
}

export default AppDownload