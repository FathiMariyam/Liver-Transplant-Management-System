import React, {useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import axios from "axios";
import Header from '../Header/Header';
import SidebarNTC from '../Sidebar/SidebarNTC';
import './Transplantsurgeon.css';


function Transplantcoordinator() {
    const [data, setData] = useState([]);

    const loadData = async () => {
        const response = await axios.get("http://localhost:5000/api-TC/get");
        setData(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteTC = (id) => {
        if (
            window.confirm("Are you sure that you wanted to delete that contact?")
        ) {
            axios.delete(`http://localhost:5000/api-TC/remove/${id}`);
            toast.success("Record deleted successfully");
            setTimeout(() => loadData(), 300);
        }
    };

  return (
    <div className='page'>
    <Header />
    <div className='content' style={{marginLeft: "-300px"}}>
    <SidebarNTC />

    <div style={{marginTop: "50px"}}>
    <h2 style={{marginLeft: "150px"}}>Transplant Coordinator</h2>

    <Link to="/AddTC">
        <button className='btn btn-add'>Add Details</button>
    </Link>

    <table className='styled-table'>
        <thead>
            <tr>
                <th style={{textAlign: "center"}}>No.</th>
                <th style={{textAlign: "center"}}>TCID</th>
                <th style={{textAlign: "center"}}>TName</th>
                <th style={{textAlign: "center"}}>Hospital</th>
                <th style={{textAlign: "center"}}>Contact No</th>
                <th style={{textAlign: "center"}}>Email</th>
                
                <th style={{textAlign: "center"}}>Action</th>
            </tr>
        </thead>
        <tbody>
            {data.map((item, index) => {
                return(
                    <tr key={item.TCID}>
                        <th scope='row'>{index+1}</th>
                        <td>{item.TCID}</td>
                        <td>{item.TName}</td>
                        <td>{item.Hospital}</td>
                        <td>{item.ContactNo}</td>
                        <td>{item.Email}</td>
                        
                        <td>
                            <Link to={`/update-TC/${item.TCID}`}>
                            <button className='btn btn-edit'>Edit</button>
                            </Link>
                            <button className='btn btn-delete' onClick={() => deleteTC(item.TCID)}>Delete</button>
                            <Link to={`/view-TC/${item.TCID}`}>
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

export default Transplantcoordinator