import React, {useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import axios from "axios";
import Header from '../Header/Header';
import SidebarNTC from '../Sidebar/SidebarNTC';
import './Transplantsurgeon.css';


function Recipientcenter() {
    const [data, setData] = useState([]);

    const loadData = async () => {
        const response = await axios.get("http://localhost:5000/api-RC/get");
        setData(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteTS = (id) => {
        if (
            window.confirm("Are you sure that you wanted to delete that contact?")
        ) {
            axios.delete(`http://localhost:5000/api-RC/remove/${id}`);
            toast.success("Contact deleted successfully");
            setTimeout(() => loadData(), 300);
        }
    };

  return (
    <div className='page'>
    <Header />
    <div className='content' style={{marginLeft: "-300px"}}>
    <div style={{marginTop: "40px"}}><SidebarNTC /></div>

    <div style={{marginTop: "50px"}}>
    <h2 style={{marginLeft: "150px"}}>Recipient Center</h2>

    <Link to="/AddRC">
        <button className='btn btn-add'>Add Details</button>
    </Link>

    <table className='styled-table'>
        <thead>
            <tr>
                <th style={{textAlign: "center"}}>No.</th>
                <th style={{textAlign: "center"}}>RCID</th>
                <th style={{textAlign: "center"}}>Hospital</th>
                <th style={{textAlign: "center"}}>Address</th>
                <th style={{textAlign: "center"}}>Contact No</th>
                <th style={{textAlign: "center"}}>Email</th>
                
                <th style={{textAlign: "center"}}>Action</th>
            </tr>
        </thead>
        <tbody>
            {data.map((item, index) => {
                return(
                    <tr key={item.RCID}>
                        <th scope='row'>{index+1}</th>
                        <td>{item.RCID}</td>
                        <td>{item.Hospital}</td>
                        <td>{item.Address}</td>
                        <td>{item.ContactNo}</td>
                        <td>{item.Email}</td>
                        
                        <td>
                            <Link to={`/update-RC/${item.RCID}`}>
                            <button className='btn btn-edit'>Edit</button>
                            </Link>
                            <button className='btn btn-delete' onClick={() => deleteTS(item.RCID)}>Delete</button>
                            <Link to={`/view-RC/${item.RCID}`}>
                            <button className='btn btn-view'>View</button>
                            </Link>
                        </td>
                    </tr>
                )
            })}
        </tbody>
    </table>     
    </div>
    </div>
    </div>
  )
}

export default Recipientcenter