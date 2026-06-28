import React from 'react';
import "./Mainlogin.css";
import Header from "../Header/Header";
import NTC from "../Assets/NTC.png";
import RC from "../Assets/RC.png";
import TC from "../Assets/TC.png";
import TS from "../Assets/TS.png";


function Mainlogin() {
  return (
    <div>
      <Header />
      <div className="login-page">
      <div className="card-container">
        <div className="card">
          <img src={TS} alt="Profile" className="profile-img" />
          <h2 className='role'>Transplant Surgeon</h2>
        </div>
        <div className="card">
          <img src={TC} alt="Profile" className="profile-img" />
          <h2 className='role'>Transplant Coordinator</h2>
        </div>
        </div>
        <div className="card-container">
        <div className="card">
          <img src={NTC} alt="Profile" className="profile-img" />
          <h2 className='role'>National Transplant Coordinator</h2>
        </div>
        <div className="card">
          <img src={RC} alt="Profile" className="profile-img" />
          <h2 className='role'>Recipient Center</h2>
        </div>
        </div>
        </div>
    </div>
  )
}

export default Mainlogin
