import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import './ListCoupon.css'
import { StoreContext } from '../../contexApi/StoreContext.jsx'

const ListCoupon = () => {
    const {SERVER_URL, coupons, setCoupons, fetchCoupons}=useContext(StoreContext)
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    
 
  
  // Fetch coupons from the API
  useEffect(() => {
    fetchCoupons();
  }, []);

  // Handle Apply Coupon
  const handleApply = async(coupon) => {
      setAppliedCoupon(coupon)
      try {
          const res = await axios.post(SERVER_URL + "/api/coupon/active", {id:coupon._id})
          if (res.data.success) {
              console.log(res.data.message)
          }
      } catch (error) {
        console.log(error.res?.data?.message||"error in active coupon");
      }
  }

  // Handle Remove Coupon
  const handleRemove = async(coupon) => {
      setAppliedCoupon(null)
      try {
        const res = await axios.post(SERVER_URL + "/api/coupon/remove", {id:coupon._id})
        if (res.data.success) {
            console.log(res.data.message)
        }
    } catch (error) {
      console.log(error.res?.data?.message||"error in remove coupon");
    }
  };

  // Handle Delete Coupon
  const handleDelete = async (id) => {
    try {
        const res=await axios.post(SERVER_URL + "/api/coupon/delete",{id})
        if (res.data.success) {
            console.log(res.data.message)
            fetchCoupons()
        }
    //   setCoupons(coupons.filter((coupon) => coupon._id !== id));
    } catch (err) {
      console.error("Failed to delete coupon:", err);
    }
    }
    
  return (
      <div>
           <h2 className='heading'>Available Coupons</h2>
      <div className="coupons-list">
        {coupons.map((coupon) => (
          <div key={coupon._id} className="coupon-card">
            <div className="coupon-details">
              <h1>{ coupon.msg }</h1>
              <h3>{coupon.name}</h3>
              <p>
                {coupon.value}
                {coupon.type === "percentage" ? "%" : "₹"} Off
              </p>
              <p className='msg'>on Items above <span>₹{ coupon.condition }</span></p>
              {/* <p className="expiry-date">
                Expires on: {new Date(coupon.expiry).toLocaleDateString()}
              </p> */}
            </div>
            <div className="button-group">
              <button
                onClick={() => handleApply(coupon)}
                disabled={appliedCoupon?._id === coupon._id}
                className="apply-button"
              >
                Apply
              </button>
              <button
                onClick={()=>handleRemove(coupon)}
               disabled={ appliedCoupon && appliedCoupon._id !== coupon._id}
                className="remove-button"
              >
                Remove
              </button>
              <button
                onClick={() => handleDelete(coupon._id)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {appliedCoupon && (
        <div className="applied-coupon">
          <p>Applied Coupon: {appliedCoupon.name}</p>
        </div>
          )}
          
    </div>
  )
}

export default ListCoupon