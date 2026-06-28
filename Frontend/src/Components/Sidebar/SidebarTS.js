import React from 'react'
import { BiHome, BiData, BiSolidDashboard, BiReceipt, BiMessage, BiSend } from 'react-icons/bi';
import './Sidebar.css'

function Sidebar() {
  return (
    <div className='menu'>
        <div className='logo'>
            <BiHome className='bookAlt-icon' />
            <h3>Transplant Surgeon</h3>
        </div>

      <div className='menu-list'>
        <a href="/dashboard/TS" className='item'>
            <BiSolidDashboard className='home-icon'/>
            Dashboard
        </a>
        <a href="/Details/TS" className='item'>
            <BiData className='home-icon'/>
            Details
        </a>
        <a href="/ViewDonor" className='item'>
            <BiSend className='home-icon'/>
            Donors
        </a>
        <a href="/ViewRecipient" className='item'>
            <BiReceipt className='home-icon'/>
            Recipients
        </a>
        <a href="/MessageListTS" className='item'>
            <BiMessage className='home-icon'/>
            Message
        </a>
        <a href="/SurgeryDetails" className='item'>
            <BiReceipt className='home-icon'/>
            Transplants
        </a>
        
      </div>
    </div>
  )
}

export default Sidebar
