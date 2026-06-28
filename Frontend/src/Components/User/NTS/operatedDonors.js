import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import axios from "axios";
import Header from '../../Header/Header';
import SidebarNTC from '../../Sidebar/SidebarNTC';
import ReactPaginate from 'react-paginate';
import '../../User/Transplantsurgeon.css';

function OperatedDonors() {
    const [data, setData] = useState([]);
    
    const [currentPage, setCurrentPage] = useState(0);
    const recordsPerPage = 5;

    const loadData = async () => {
        const response = await axios.get("http://localhost:5000/api-OD/get");
        setData(response.data);
        // Initialize filteredData
    };

    useEffect(() => {
        loadData();
    }, []);

   /* const handleFilterCriteriaChange = (event) => {
        setFilterCriteria(event.target.value);
        setFilters({
            bloodGroup: '',
            sex: ''
        });
        setFilteredData(data); // Reset filtered data when filter criteria changes
    };

    const handleFilterChange = (event) => {
        const { name, value } = event.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        applyFilters(newFilters);
    };

    const applyFilters = (newFilters) => {
        let filtered = data;

        if (newFilters.bloodGroup) {
            filtered = filtered.filter(donor => donor.Blood_Group === newFilters.bloodGroup);
        }

        if (newFilters.sex) {
            filtered = filtered.filter(donor => donor.Sex === newFilters.sex);
        }

        setFilteredData(filtered);
        setCurrentPage(0); // Reset to the first page when filters change
    };
*/
    const handlePageClick = ({ selected }) => {
        setCurrentPage(selected);
    };

    const offset = currentPage * recordsPerPage;
    const currentData = data.slice(offset, offset + recordsPerPage);
    const pageCount = Math.ceil(data.length / recordsPerPage);

    return (
        <div className='page'>
            <Header />
            <div className='content' style={{marginLeft: "-330px"}}>
                <SidebarNTC />

                <div style={{ marginTop: "50px", background: "white", padding: "25px", borderRadius: "15px", marginLeft: "150px" }}>
                    <h2 style={{ marginLeft: "220px" }}>Operated Donors List</h2>
                <table className='styled-table' style={{ marginTop: "30px", marginLeft: "10px" }}>
                    <thead>
                        <tr>
                            <th style={{ textAlign: "center" }}>No.</th>
                            <th style={{ textAlign: "center" }}>DonorNo</th>
                            <th style={{ textAlign: "center" }}>Name</th>
                            <th style={{ textAlign: "center" }}>Gender</th>
                            <th style={{ textAlign: "center" }}>Age</th>
                            <th style={{ textAlign: "center" }}>Blood Group</th>
                            <th style={{ textAlign: "center" }}>TCID</th>
                            <th style={{ textAlign: "center" }}>Status</th>
                            <th style={{ textAlign: "center" }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentData.map((item, index) => (
                            <tr key={item.DID}>
                                <th scope='row'>{offset + index + 1}</th>
                                <td>{item.DID}</td>
                                <td>{item.DName}</td>
                                <td>{item.Sex}</td>
                                <td>{item.Age}</td>
                                <td>{item.Blood_Group}</td>
                                <td>{item.TCID}</td>
                                <td>{item.Status}</td>
                                <td>
                                    <Link to={`/view-D/${item.DID}`}>
                                        <button className='btn btn-view'>View</button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    </table>
                    <br />
                  <div style={{marginLeft: "50px"}}>
                    <ReactPaginate
                    previousLabel={"Previous"}
                    nextLabel={"Next"}
                    pageCount={pageCount}
                    onPageChange={handlePageClick}
                    containerClassName={"pagination"}
                    activeClassName={"active"}
                    pageClassName={"page-item"}
                    pageLinkClassName={"page-link"}
                    previousClassName={"page-item"}
                    previousLinkClassName={"page-link"}
                    nextClassName={"page-item"}
                    nextLinkClassName={"page-link"}
                    breakClassName={"page-item"}
                    breakLinkClassName={"page-link"} 
                />
                  </div>
                
              </div>

            </div>
            
        </div>
    );
}

export default OperatedDonors;
