import React from 'react'
import './Sidebar.css'
import {Link} from 'react-router-dom'
import add_pro from '../../assets/Ocart.png'
import files from '../../assets/Cfile.png'
function Sidebar() {
  return (
    <div className='sidebar'>
        <Link to={'/addproduct'} style={{textDecoration:"none"}}>
        <div className="sidebar-item">
            <img src={add_pro} alt="" />
            <p>Add Product</p>
        </div>
        </Link>
        <Link to={'/listproduct'} style={{textDecoration:"none"}}>
        <div className="sidebar-item">
            <img src={files} alt="" />
            <p>Product's List</p>
        </div>
        </Link>
    </div>
  )
}

export default Sidebar