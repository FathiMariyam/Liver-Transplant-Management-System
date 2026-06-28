import React from 'react';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/SidebarNTC';
import "./Dashboard.css";
import UserChart from '../User/NTS/UserChart';
import RBarchart from '../User/NTS/RBarchart';
import DBarChart from '../User/NTS/DBarChart';
import Notification from '../User/NTS/Notification';


function DashboardNTC() {
  return (
    <div>
      <Header />
      <div className='content' style={{marginTop: "70px", marginLeft: "-180px"}}>
        <Sidebar />
      <div style={{backgroundColor: "white", borderRadius: "15px", margin: "25px", marginBottom: "2px", padding: "20px", display: "flex"}}>
      <div><UserChart /></div>
      <div style={{marginTop: "40px"}}><RBarchart /></div> 
      <div style={{marginTop: "40px", marginLeft: "15px"}}><DBarChart /></div>
      <div style={{marginLeft: "20px"}}><Notification /></div> 
      </div>
      </div>
    </div>
  );
};

export default DashboardNTC;
