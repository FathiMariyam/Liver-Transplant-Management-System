import React from 'react'
import './Header.css'
import logo from '../Assets/Logo.png'

function Header() {
  return (
    <div className='header'>
        <img src={logo} alt='Logo' className='logo' />
        <h1 className='title'> LIVER TRANSPLANT MANAGEMENT SYSTEM </h1>
    </div>
  );
}

export default Header
