import React from 'react';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/SidebarTS';
import "./Dashboard.css";

function DashboardTS() {
  return (
    <div>
    <Header />
    <div className='content' style={{marginLeft: "-600px"}}>
    <Sidebar />
    <h2 style={{marginLeft: "300px", marginTop: "25px"}}>Transplant Surgeon Dashboard</h2>
    </div>
    </div>
  );
};

export default DashboardTS;
