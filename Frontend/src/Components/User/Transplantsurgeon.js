import React, {useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import axios from "axios";
import Header from '../Header/Header';
import SidebarNTC from '../Sidebar/SidebarNTC';
import './Transplantsurgeon.css';


function Transplantsurgeon() {
    const [data, setData] = useState([]);

    const loadData = async () => {
        const response = await axios.get("http://localhost:5000/api/get");
        setData(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteTS = (id) => {
        if (
            window.confirm("Are you sure that you wanted to delete that contact?")
        ) {
            axios.delete(`http://localhost:5000/api/remove/${id}`);
            toast.success("Contact deleted successfully");
            setTimeout(() => loadData(), 300);
        }
    };

  return (
    <div className='page'>
    <Header />
    <div className='content' style={{marginLeft: "-310px"}}>
    <SidebarNTC />
    
    <div style={{marginTop: "50px"}}>
    <h2 style={{marginLeft: "150px"}}>Transplant Surgeon</h2>

    <Link to="/AddTS">
        <button className='btn btn-add'>Add Details</button>
    </Link>

    <table className='styled-table'>
        <thead>
            <tr>
                <th style={{textAlign: "center"}}>No.</th>
                <th style={{textAlign: "center"}}>TSID</th>
                <th style={{textAlign: "center"}}>Register NO</th>
                <th style={{textAlign: "center"}}>Name</th>
                <th style={{textAlign: "center"}}>Email</th>
                <th style={{textAlign: "center"}}>Availability</th>
                
                <th style={{textAlign: "center"}}>Action</th>
            </tr>
        </thead>
        <tbody>
            {data.map((item, index) => {
                return(
                    <tr key={item.TSID}>
                        <th scope='row'>{index+1}</th>
                        <td>{item.TSID}</td>
                        <td>{item.RegisterNo}</td>
                        <td>{item.TName}</td>
                        <td>{item.Email}</td>
                        <td>{item.Availability}</td>
                        
                        <td>
                            <Link to={`/update/${item.TSID}`}>
                            <button className='btn btn-edit'>Edit</button>
                            </Link>
                            <button className='btn btn-delete' onClick={() => deleteTS(item.TSID)}>Delete</button>
                            <Link to={`/view/${item.TSID}`}>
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

export default Transplantsurgeon