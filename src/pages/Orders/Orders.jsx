import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import './Orders.css'
import { StoreContext } from '../../contexApi/StoreContext.jsx'
import { toast } from 'react-toastify'

const Orders = () => {

  const [allOrders, setAllOrders] = useState([])
  const { SERVER_URL } = useContext(StoreContext)

  const fetchAllOrders = async () => {

    try {
      const response = await axios.get(SERVER_URL + "/api/order/allorders")

      if (response.data.success) {
        setAllOrders(response.data.orders)
        console.log(response.data.orders)
      }
      else {
        toast.error("Error in fetching orders")
      }

    } catch (error) {
      console.log(error.response?.data?.message || "Error in fetching all orders")
    }

  }

  const statusHandler = async (event, orderId) => {
    let status = event.target.value
    try {
      const response = await axios.post(SERVER_URL + "/api/order/status", { orderId, status })

      if (response.data.success) {
        await fetchAllOrders()
      }
    } catch (error) {

    }
  }

  const cancelOrderHandler = async (orderId) => {
    try {
      const response = await axios.post(SERVER_URL + "/api/order/cancel", { orderId })
      if (response.data.success) {
        toast.success("Order cancelled successfully")
        await fetchAllOrders()
      } else {
        toast.error("Failed to cancel order")
      }
    } catch (error) {
      console.log(error.response?.data?.message|| "error in deleting order")
    }
  }

  useEffect(() => {
    fetchAllOrders()
  }, [])

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {allOrders.map((order, index) => (
          <div key={index} className="order-item">
            <img src='/orderIcon.png' alt="" />
            <div>
              <p className="order-item-food">
                {order.items.map((item, index) => {
                  if (order.items.length - 1 === index) {
                    return item.name + "x" + item.quantity
                  }
                  else {
                    return item.name + "x" + item.quantity + ", "
                  }
                })}
              </p>
              <p className="order-item-name">{order.address.firstName + " " + order.address.lastName}</p>
              <div className="order-item-address">
                <p>{order.address.street + ","}</p>
                <p>{order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.zipcode}</p>
              </div>
              <p className="order-item-phone">
                {order.address.phone}
              </p>
            </div>
            <p>Items: {order.items.length}</p>
            <p>Amount: ₹{order.amount}</p>
            <select onChange={(event) => statusHandler(event, order._id)} value={order.status} >
              <option value="Food Processing">Food Processing</option>
              <option value="Out For Delivery">Out For Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
            {order.status !== "Delivered" && (
              <button className="cancel-button" onClick={() => cancelOrderHandler(order._id)}>
                Cancel Order
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders