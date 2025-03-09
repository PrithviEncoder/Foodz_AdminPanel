import React from 'react'
import { assets } from '../../assets/assets.js'
import './Navbar.css'

const Navbar = () => {
    return (
        <div className='navbar'>
            <img className='logo' src='/logo.jpg' alt="logo" />
            <img className='profile ' src={assets.profile_image} alt="profile" />
        </div>
    )
}

export default Navbar