import React, { useContext, useEffect, useState } from 'react'
import './List.css'
import { StoreContext } from '../../contexApi/StoreContext.jsx'
import Edit from '../../components/Edit/Edit.jsx'
import Search from '../../components/Search/Search.jsx'


const List = () => {
  
  const {SERVER_URL,list,filterItems,fetchList,setItemID}=useContext(StoreContext)


  useEffect(() => {
    fetchList()
  }, [])


  return (
    <div className='list add flex-column'>
      <Edit />
      <Search/>
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {filterItems.map((item, index) => {
          return (
            <div className="list-table-format" key={index}>
              <img src={`${SERVER_URL}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
              <p onClick={() => {
                setItemID(item._id)
              }} className='cursor remove-btn'>...</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List