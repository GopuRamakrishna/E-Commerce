import React from 'react'
import './Navbar.css'
import nav_logo from '../../assets/logo_big.png'
import drop from '../../assets/dropdown_icon.png'

function Navbar() {
  return (
    <div className='navbar '>
        <div className='one'>
        <img src={nav_logo} alt="" className='nav-logo' />
        <h1>SHOPPER</h1>
        </div>
        <div className='two'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXvRLjvJ-BNF3VEjaP-c9Q-fentb3KZ-t5qw&s" alt="" className='nav-profile' />
        <img src={drop} alt="" className='' /></div>
    </div>
  )
}

export default Navbar