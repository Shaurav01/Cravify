import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { useState } from 'react'
import { StoreContext } from '../../context/StoreContext'

function FoodItem ({id,name,price,description,image}) {
  const {cartItems,addToCart,removeFromCart,url} = useContext(StoreContext);

  return (
    <div className='w-full mx-auto rounded-[15px] shadow-[0px_0px_10px_rgba(0,0,0,0.08)] transition-all duration-300 animate-fadeIn'>
        <div className="relative">
            <img className='w-full rounded-t-[15px]' src={url+"/images/"+image} alt="" />
            {!cartItems[id]
                ?<img className='w-[35px] absolute bottom-[15px] right-[15px] cursor-pointer rounded-full bg-black dark:bg-white' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt="" />
                :<div className='cursor-pointer absolute bottom-[15px] right-[15px] flex items-center gap-[10px] p-1.5 rounded-full bg-white dark:bg-[rgb(36,32,32)]'>
                  <img className='w-[30px]' onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt='' />
                  <p className='text-black dark:text-white'>{cartItems[id]}</p>
                  <img className='w-[30px]' onClick={()=>addToCart(id)} src={assets.add_icon_green} alt='' />
                  </div>
            }
        </div>
        <div className="p-5 bg-white dark:bg-[rgb(36,32,32)]">
            <div className="grid justify-between items-center mb-2.5">
                <p className='text-xl font-medium text-black dark:text-white'>{name}</p>
                <img className='w-[70px] dark:invert' src={assets.rating_starts} alt="" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-xs">{description}</p>
            <p className="text-[tomato] dark:text-white text-[22px] font-medium my-2.5">Rs.{price}</p>
        </div>
    </div>
  )
}

export default FoodItem