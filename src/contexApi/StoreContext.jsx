import React, { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";




export const StoreContext = createContext()

const StoreContextProvider = (props) => {

  const SERVER_URL = "http://localhost:8000"
  const [list, setList] = useState([])
  const [filterItems,setFilterItems]=useState([])
  const [itemID, setItemID] = useState("");
  const [isEdit, setIsEdit] = useState(false)
      const [coupons, setCoupons] = useState([])
  
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad",
    tags: ""
  });//otherwise it will give ucontrolled error



  const fetchList = async () => {
    const response = await axios.get(`${SERVER_URL}/api/food/list`)

    console.log(response.data)

    if (response.data.success) {
      //response.data is axios data recived from server object which inclue messege,success,data
      setList(response.data.data)
      setFilterItems(response.data.data)
    }
    else {
      toast.error("Error")
    }
  }

  //coupon list fetching
   const fetchCoupons = async () => {
        try {
          const res = await axios.get(SERVER_URL+"/api/coupon/list");
          setCoupons(res.data.list);
        } catch (err) {
          console.error("Failed to fetch coupons:", err);
        }
      }

  const contextValue = {
    SERVER_URL,
    list,
    itemID,
    isEdit,
    data,
    filterItems,
    coupons,
    setCoupons,
    fetchCoupons,
    setFilterItems,
    setData,
    setIsEdit,
    setItemID,
    setList,
    fetchList
  }

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  )
}

export default StoreContextProvider