import React from 'react'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {

  const { cartItems, food_list, removeFromCart, getTotalCartAmount, url } = useContext(StoreContext)

  const navigate = useNavigate();

  return (
    <div className='mt-[100px]'>
      <div>
        <div className="grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-gray-500 dark:text-white text-[max(1vw,12px)]">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr className='h-px bg-[#e2e2e2] border-none' />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className='grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-[max(1vw,12px)] my-[10px] text-black'>
                  <img src={url+"/images/"+item.image} alt="" className='w-[50px]' />
                  <p>{item.name}</p>
                  <p>Rs.{item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>Rs.{item.price * cartItems[item._id]}</p>
                  <p onClick={()=>removeFromCart(item._id)} className='cursor-pointer'>x</p>
                </div>
                <hr className='h-px bg-[#e2e2e2] border-none' />
              </div>
            )
          }
        })}
      </div>
      <div className="mt-20 flex flex-col-reverse max-[750px]:flex-col-reverse justify-between gap-[max(12vw,20px)]">
        <div className="flex-1 flex flex-col gap-5 text-gray-500 dark:text-white">
          <h2>Cart Totals</h2>
          <div>
            <div className="flex justify-between text-[#555] dark:text-white">
                <p>Subtotal</p>
                <p>Rs.{getTotalCartAmount()}</p>
            </div>
            <hr className='my-[10px]' />
            <div className="flex justify-between text-[#555] dark:text-white">
                <p>Delivery Fee</p>
                <p>Rs.{getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr className='my-[10px]' />
            <div className="flex justify-between text-[#555] dark:text-white">
                <b>Total</b>
                <b>Rs.{getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button onClick={()=>navigate('/order')} className='border-none text-white bg-[tomato] w-[max(15vw,200px)] py-3 px-0 rounded cursor-pointer'>PROCEED TO CHECKOUT</button>
        </div>
        <div className="flex-1 max-[750px]:justify-start">
          <div>
            <p className='text-[#555] dark:text-white'>If you have a promo code, Enter it here</p>
            <div className='mt-[10px] flex justify-between items-center bg-[#eaeaea] rounded'>
                <input type="text" placeholder='Promo Code' className='bg-transparent border-none outline-none pl-[10px]' />
                <button className='w-[max(10vw,150px)] py-3 px-[5px] bg-black border-none text-white rounded cursor-pointer'>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart