import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import Header from '../Header/Header';
import SidebarNTC from '../Sidebar/SidebarTS';
import '../User/Transplantsurgeon.css';

function SurgeryDetails() {
    const [data, setData] = useState([]);

    const loadData = async () => {
        const token = localStorage.getItem('token'); // Retrieve the token from localStorage

        try {
            const response = await axios.get("http://localhost:5000/api-Surgery/get", {
                headers: { 'Authorization': `Bearer ${token}` } // Include the token in the header
            });
            setData(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Error fetching data');
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteTS = async (id) => {
        const token = localStorage.getItem('token'); // Retrieve the token from localStorage

        if (window.confirm("Are you sure that you want to delete this record?")) {
            try {
                await axios.delete(`http://localhost:5000/api-Surgery/remove/${id}`, {
                    headers: { 'Authorization': `Bearer ${token}` } // Include the token in the header
                });
                toast.success("Record deleted successfully");
                loadData();
            } catch (error) {
                console.error('Error deleting record:', error);
                toast.error('Error deleting record');
            }
        }
    };

    return (
        <div className='page'>
            <Header />
            <div className='content' style={{marginLeft: "-120px"}}>
                <SidebarNTC />
                <div style={{ marginTop: "30px", background: "white", borderRadius: "15px", marginLeft: "150px", padding: "35px" }}>
                    <h2 style={{ marginLeft: "2px", marginTop: "0px" }}>Surgery Details</h2>
                    <Link to="/AddSurgery">
                        <button className='btn btn-add'>Add Surgery</button>
                    </Link>
                    <table className='styled-table'>
                        <thead>
                            <tr>
                                <th style={{ textAlign: "center" }}>No.</th>
                                <th style={{ textAlign: "center" }}>Surgery ID</th>
                                <th style={{ textAlign: "center" }}>Recipient</th>
                                <th style={{ textAlign: "center" }}>Donor</th>
                                <th style={{ textAlign: "center" }}>Transplant Unit</th>
                                <th style={{ textAlign: "center" }}>Surgery Date</th>
                                <th style={{ textAlign: "center" }}>Status</th>
                                <th style={{ textAlign: "center" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, index) => {
                                return (
                                    <tr key={item.SurgeryID}>
                                        <th scope='row'>{index + 1}</th>
                                        <td>{item.SurgeryID}</td>
                                        <td>{item.RID}</td>
                                        <td>{item.DID}</td>
                                        <td>{item.TransplantUnit}</td>
                                        <td>{item.SurgeryDate}</td>
                                        <td>{item.Status}</td>
                                        <td>
                                            <Link to={`/update-Surgery/${item.SurgeryID}`}>
                                                <button className='btn btn-edit'>Edit</button>
                                            </Link>
                                            <button className='btn btn-delete' onClick={() => deleteTS(item.SurgeryID)}>Delete</button>
                                            <Link to={`/view-Surgery/${item.SurgeryID}`}>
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
    );
}

export default SurgeryDetails;
