import React, { useEffect, useState } from 'react'
import {toast} from "react-toastify"
import axios from "axios"
import {assets} from "../../assets/assets"

const Orders = ({url}) => {

  const [orders,setOrders] = useState([]);

  const fetchAllOrders = async () => {
    const response = await axios.get(url+"/api/order/list");
    if (response.data.success){
      setOrders(response.data.data);
      console.log(response.data.data);
    }
    else{
      toast.error("Error")
    }
  }

  const statusHandler = async (event,orderId) => {
    const response = await axios.post(url+"/api/order/status",{
      orderId,
      status:event.target.value
    })
    if (response.data.success){
      await fetchAllOrders();
    }
  }


useEffect(()=>{
  fetchAllOrders();
},[])

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order,index)=>(
          <div key={index} className='grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr] max-[1000px]:grid-cols-[0.5fr_2fr_1fr] items-start gap-[30px] border border-[tomato] p-5 max-[1000px]:p-[15px_8px] my-[30px] text-sm max-[1000px]:text-xs text-[#505050]'>
            <img src={assets.parcel_icon} alt="" className='max-[1000px]:w-10' />
            <div>
              <p className='font-semibold'>
                {order.items.map((item,index)=>{
                  if (index===order.items.length-1){
                    return item.name + " x " + item.quantity
                  }
                  else{
                    return item.name + " x " + item.quantity + ", "
                  }
                })}
              </p>
              <p className='font-semibold mt-[30px] mb-[5px]'>{order.address.firstName+" "+order.address.lastName}</p>
              <div className="mb-[10px]">
                <p>{order.address.street+","}</p>
                <p>{order.address.city+", "+order.address.state+", "+order.address.country+", "+order.address.zipcode}</p>
              </div>
              <p className="order-item-phone">{order.address.phone}</p>
            </div>
            <p>Items : {order.items.length}</p>
            <p>Rs.{order.amount}</p>
            <select onChange={(event)=>statusHandler(event,order._id)} value={order.status} className='bg-[#ffe8e4] dark:bg-black dark:text-white border border-[tomato] min-w-[120px] w-[10vw] p-[10px] max-[1000px]:p-[5px] max-[1000px]:text-xs outline-none'>
              <option value="Food Processing">Food Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders