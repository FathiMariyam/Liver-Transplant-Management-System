import React, { useState } from 'react';
import { BiBookAlt, BiUser, BiSend, BiReceipt, BiSolidDashboard, BiLink, BiMessage, BiBookOpen } from 'react-icons/bi';
import './Sidebar.css';

function Sidebar() {
  const [isUsersOpen, setIsUsersOpen] = useState(false);
  const [isDonorsOpen, setIsDonorsOpen] = useState(false); // Add state for donors dropdown

  const toggleUsersDropdown = () => {
    setIsUsersOpen(!isUsersOpen);
    setIsDonorsOpen(false); // Close donors dropdown when users dropdown is toggled
  };

  const toggleDonorsDropdown = () => {
    setIsDonorsOpen(!isDonorsOpen);
    setIsUsersOpen(false); // Close users dropdown when donors dropdown is toggled
  };

  return (
    <div className='menu'>
      <div className='logo'>
        <BiBookAlt className='bookAlt-icon' />
        <h2>NTC</h2>
      </div>

      <div className='menu-list'>
        <a href="/dashboard/NTC" className='item'>
          <BiSolidDashboard className='home-icon'/>
          Dashboard
        </a>
        <a href="#" className='item' onClick={toggleUsersDropdown}>
          <BiUser className='stats-icon'/>
          Users
          {isUsersOpen ? (
            <span className="dropdown-icon">▲</span>
          ) : (
            <span className="dropdown-icon">▼</span>
          )}
        </a>
        {isUsersOpen && (
          <div className="dropdown-content">
            <a href="/Users" className='dropdown-item'>Users</a>
            <a href="/TC" className='dropdown-item'>Transplant Coordinator</a>
            <a href="/TS" className='dropdown-item'>Transplant Surgeon</a>
            <a href="/RC" className='dropdown-item'>Recipient Center</a>
          </div>
        )}
        <a href="/RCpage" className='item'>
          <BiReceipt className='home-icon'/>
          Recipients
        </a>
        <a href="#" className='item' onClick={toggleDonorsDropdown}>
          <BiUser className='stats-icon'/>
          Donors
          {isDonorsOpen ? (
            <span className="dropdown-icon">▲</span>
          ) : (
            <span className="dropdown-icon">▼</span>
          )}
        </a>
        {isDonorsOpen && (
          <div className="dropdown-content">
            <a href="/Dpage" className='dropdown-item'>Donors</a>
            <a href="/OperatedDonors" className='dropdown-item'>Operated Donors</a>
          </div>
        )}
        <a href="/PotentialRecipient" className='item'>
          <BiLink className='solidReport-icon'/>
          Find Match
        </a>
        <a href="/MessageListNTC" className='item'>
          <BiMessage className='solidReport-icon'/>
          Message
        </a>
        <a href="/Report" className='item'>
          <BiBookOpen className='solidReport-icon'/>
          Report
        </a>
      </div>
    </div>
  );
}

export default Sidebar;
