import React, { useContext, useState } from 'react'
import './Coupon.css'
import axios from 'axios';
import { StoreContext } from '../../contexApi/StoreContext.jsx';
import ListCoupon from '../../components/ListCoupon/ListCoupon.jsx';


const Coupon = () => {
    const {SERVER_URL, fetchCoupons}=useContext(StoreContext)
    const [form, setForm] = useState({ name: "", msg:"", type: "percentage",condition:"" ,value: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
      console.log("Coupon Data:", form)
      try {
          const response = await axios.post(SERVER_URL + "/api/coupon/create", form)
          if (response.data.success) {
              console.log("new coupon",response.data.coupon);
              fetchCoupons()
          }
      } catch (error) {
        console.log(error.response?.data?.message||"Error in coupon creation");
        
      }
  };


  return (
      <div className='coupon'>
          <form onSubmit={handleSubmit} className="coupon-form">
      <input
        type="text"
        name="name"
        placeholder="Coupon Name"
        value={form.name}
        onChange={handleChange}
        required
        className="input-field"
        />
         <input
        type="text"
        name="msg"
        placeholder="Coupon Message"
        value={form.msg}
        onChange={handleChange}
        required
        className="input-field"
      />
      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        required
        className="input-field"
      >
        <option value="percentage">Percentage</option>
        <option value="fixed">Fixed</option>
        </select>
        <input
        type="number"
        name="condition"
        placeholder="Offer applied at item above"
        value={form.condition}
        onChange={handleChange}
        required
        className="input-field"
      />
        
      <input
        type="number"
        name="value"
        placeholder="Discount Value"
        value={form.value}
        onChange={handleChange}
        min="1"
        max={form.type === "percentage" ? 50 : undefined}
        required
        className="input-field"
      />
      <button type="submit" className="submit-button">
        Create Coupon
      </button>
          </form> 
          
          <ListCoupon/>
    </div>
  )
}

export default Coupon