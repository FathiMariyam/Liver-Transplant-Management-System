import React from 'react'
import { BiHome, BiData } from 'react-icons/bi';
import './Sidebar.css'

function Sidebar() {
  return (
    <div className='menu'>
        <div className='logo'>
            <BiHome className='bookAlt-icon' />
            <h3>Transplant Coordinator</h3>
        </div>

      <div className='menu-list'>
        <a href="/Details/TC" className='item'>
            <BiData className='home-icon'/>
            Details
        </a>
        
      </div>
    </div>
  )
}

export default Sidebar
