import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {

  const {getTotalCartAmount,token,food_list,cartItems,url} = useContext(StoreContext)

  const [data,setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }

  const placeOrder = async (event) => {
    event.preventDefault();
    let orderItems = [];
    food_list.map((item)=>{
      if (cartItems[item._id]>0) {
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo)
      }
    })
    let orderData = {
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+2,
    }
    let response = await axios.post(url+"/api/order/place",orderData,{headers:{token}})
    if (response.data.success){
      const {session_url} = response.data;
      window.location.replace(session_url);
    }
    else{
      alert("Error");
    }
  }

  const navigate = useNavigate();


  useEffect(()=>{
    if (!token){
      navigate('/cart')
    }
    else if(getTotalCartAmount()===0)
    {
      navigate('/cart')
    }
  },[token])


  return (
    <form onSubmit={placeOrder} className='flex items-start justify-between gap-[50px] mt-[100px]'>
      <div className="w-full max-w-[max(30%,500px)]">
      <p className="text-[30px] font-semibold mb-[50px] dark:text-white text-black">Delivery Information</p>
      <div className="flex gap-[10px]">
        <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white dark:placeholder:text-white bg-white text-black placeholder:text-black' />
        <input required name='lastName'onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white dark:placeholder:text-white bg-white text-black placeholder:text-black' />
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white bg-white text-black' />
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white bg-white text-black' />
        <div className="flex gap-[10px]">
        <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white dark:placeholder:text-white bg-white text-black placeholder:text-black' />
        <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white dark:placeholder:text-white bg-white text-black placeholder:text-black' />
        </div>
        <div className="flex gap-[10px]">
        <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white dark:placeholder:text-white bg-white text-black placeholder:text-black' />
        <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white dark:placeholder:text-white bg-white text-black placeholder:text-black' />
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' className='mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-[tomato] dark:bg-black dark:text-white bg-white text-black' />
      </div>
      <div className="w-full max-w-[max(40%,500px)]">
      <div className="cart-total [&>button]:mt-[30px]">
          <h2>Cart Totals</h2>
          <div>
          <div className="cart-total-details">
                <p>Subtotal</p>
                <p>Rs.{getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>Rs.{getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
                <b>Total</b>
                <b>Rs.{getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button type='submit'>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder