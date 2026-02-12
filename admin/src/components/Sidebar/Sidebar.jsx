import React from 'react'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-screen border-[1.5px] border-t-0 border-[#a9a9a9] text-[max(1vw,10px)]'>
        <div className="pt-[50px] pl-[20%] flex flex-col gap-5">
            <NavLink to='/add' className={({isActive}) => `flex items-center gap-3 border border-[#a9a9a9] border-r-0 py-2 px-[10px] rounded-tl-[3px] rounded-bl-[3px] cursor-pointer ${isActive ? 'bg-[var(--sidebar)] border-[magenta]' : ''}`}>
                <img className='addd' src={assets.add_icon} alt="" />
                <p className='max-[900px]:hidden'>Add Items</p>
            </NavLink>
            <NavLink to='/list' className={({isActive}) => `flex items-center gap-3 border border-[#a9a9a9] border-r-0 py-2 px-[10px] rounded-tl-[3px] rounded-bl-[3px] cursor-pointer ${isActive ? 'bg-[var(--sidebar)] border-[magenta]' : ''}`}>
                <img className='listt' src={assets.order_icon} alt="" />
                <p className='max-[900px]:hidden'>List Items</p>
                </NavLink>
            <NavLink to='/orders' className={({isActive}) => `flex items-center gap-3 border border-[#a9a9a9] border-r-0 py-2 px-[10px] rounded-tl-[3px] rounded-bl-[3px] cursor-pointer ${isActive ? 'bg-[var(--sidebar)] border-[magenta]' : ''}`}>
                <img className='orderr' src={assets.order_icon} alt="" />
                <p className='max-[900px]:hidden'>Orders</p>
                </NavLink>
        </div>
    </div>
  )
}

export default Sidebar