import React from 'react'
import './Admin.css'
import Sidebar from '../../Components/Sidebar/Sidebar.jsx'
import { Routes,Route } from 'react-router-dom'
import Addproduct from '../../Components/Addproduct/Addproduct.jsx'
import Listproduct from '../../Components/Listproduct/Listproduct.jsx'
function Admin() {
  return (
<div className='admin'>
       <Sidebar/>
      <div className="divi">
 <Routes>
  <Route path='/addproduct' element={<Addproduct/>}/>
  <Route path='/listproduct' element={<Listproduct/>} />
 </Routes>
 </div>
</div>
  )
}

export default Admin