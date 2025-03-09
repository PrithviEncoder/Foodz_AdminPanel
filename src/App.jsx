import React,{useState} from 'react'
import Navbar from '../../adminPanel/src/components/Navbar/Navbar.jsx'
import Sidebar from '../../adminPanel/src/components/Sidebar/Sidebar.jsx'
import { Route, Routes } from 'react-router-dom'
import List from '../../adminPanel/src/pages/List/List.jsx'
import Orders from '../../adminPanel/src/pages/Orders/Orders.jsx'
import Add from '../../adminPanel/src/pages/Add/Add.jsx'
import { ToastContainer } from 'react-toastify';
import ConfirmBox from '../../adminPanel/src/components/Confirmbox/ConfirmBox.jsx'
import Coupon from './pages/Coupon/Coupon.jsx'

const App = () => {
  
  
  return (
    <div className='app'>
      <ToastContainer />
      <ConfirmBox/>
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path="/add" element={<Add/>} />
          <Route path="/list" element={<List/>} />
          <Route path="/orders" element={<Orders/>} />
          <Route path="/coupon" element={<Coupon/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App