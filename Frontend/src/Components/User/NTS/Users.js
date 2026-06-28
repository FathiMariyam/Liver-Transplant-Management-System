import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import Header from '../../Header/Header';
import SidebarNTC from '../../Sidebar/SidebarNTC';
import '../../User/Transplantsurgeon.css';

function Users() {
    const [data, setData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(5);
    const navigate = useNavigate();

    const loadData = async () => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage
        if (!token) {
            // If no token, redirect to login
            navigate('/login');
            return;
        }

        try {
            const response = await axios.get("http://localhost:5000/api-U/get", {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setData(response.data);
        } catch (error) {
            if (error.response && error.response.status === 401) {
                // If unauthorized, redirect to login
                navigate('/login');
            } else {
                toast.error("Failed to load data");
            }
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteUsers = async (id) => {
        if (window.confirm("Are you sure that you wanted to delete that user?")) {
            const token = localStorage.getItem('token');
            try {
                await axios.delete(`http://localhost:5000/api-U/remove/${id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                toast.success("User deleted successfully");
                setTimeout(() => loadData(), 300);
            } catch (error) {
                toast.error("Failed to delete user");
            }
        }
    };

    // Calculate total pages
    const totalPages = Math.ceil(data.length / recordsPerPage);

    // Get current records
    const indexOfLastRecord = currentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    const currentRecords = data.slice(indexOfFirstRecord, indexOfLastRecord);

    // Handle pagination
    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <div className='page'>
            <Header />
            <div className='content' style={{marginLeft: "-360px"}}>
                <SidebarNTC />

                <div style={{ marginTop: "30px", marginLeft: "180px" }}>
                    <h2 style={{ marginLeft: "150px" }}>Users</h2>

                    <Link to="/CreateUser">
                        <button className='btn btn-add'>Create User</button>
                    </Link>

                    <table className='styled-table'>
                        <thead>
                            <tr>
                                <th style={{ textAlign: "center" }}>No.</th>
                                <th style={{ textAlign: "center" }}>SPID</th>
                                <th style={{ textAlign: "center" }}>Email</th>
                                <th style={{ textAlign: "center" }}>Role</th>
                                <th style={{ textAlign: "center" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentRecords.map((item, index) => {
                                return (
                                    <tr key={item.SPID}>
                                        <th scope='row'>{indexOfFirstRecord + index + 1}</th>
                                        <td>{item.SPID}</td>
                                        <td>{item.email}</td>
                                        <td>{item.role}</td>
                                        <td>
                                            <Link to={`/update-U/${item.SPID}`}>
                                                <button className='btn btn-edit'>Edit</button>
                                            </Link>
                                            <button className='btn btn-delete' onClick={() => deleteUsers(item.SPID)}>Delete</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    
                    <div className='pagination' style={{ marginLeft: "150px", marginTop: "20px" }}>
                        <button onClick={handlePrevPage} disabled={currentPage === 1} className='btn' style={{color: "black", marginRight: "10px", border: "1px solid #27374d"}}>Previous</button>
                        <span style={{marginTop: "10px"}}> Page {currentPage} of {totalPages} </span>
                        <button onClick={handleNextPage} disabled={currentPage === totalPages} className='btn' style={{color: "black", marginLeft: "10px", border: "1px solid #27374d"}}>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Users;
