import React from 'react'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='flex flex-col gap-5' id='explore-menu'>
        <h1 className='text-[#262626] font-medium text-white lightcolors:text-black'>Explore our menu</h1>
        <p className='max-w-[50%] text-[#808080] text-white lightcolors:text-black max-[1050px]:max-w-full max-[1050px]:text-sm'>Choose from a diverse menu featuring a delectable array of dishes.</p>
        <div className="flex justify-between items-center gap-[30px] text-center my-5 overflow-x-scroll [&::-webkit-scrollbar]:hidden">
            {menu_list.map((item, index)=>{
                return (
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='text-center'>
                        <img className={category===item.menu_name?"w-[7.5vw] min-w-[80px] cursor-pointer rounded-full transition-all duration-200 border-4 border-[tomato] p-0.5":"w-[7.5vw] min-w-[80px] cursor-pointer rounded-full transition-all duration-200"} src={item.menu_image} alt="" />
                        <p className='mt-2.5 text-[#747474] text-[max(1.4vw,16px)] cursor-pointer text-white lightcolors:text-black'>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr className='my-2.5 h-0.5 bg-[#e2e2e2] border-none' />
    </div>
  )
}

export default ExploreMenu