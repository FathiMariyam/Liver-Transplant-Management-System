import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import axios from "axios";
import Header from '../../Header/Header';
import SidebarNTC from '../../Sidebar/SidebarNTC';
import ReactPaginate from 'react-paginate';
import '../../User/Transplantsurgeon.css';

function Donorpage() {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [filterCriteria, setFilterCriteria] = useState('');
    const [filters, setFilters] = useState({
        bloodGroup: '',
        sex: ''
    });
    const [currentPage, setCurrentPage] = useState(0);
    const recordsPerPage = 4;

    const loadData = async () => {
        const response = await axios.get("http://localhost:5000/api-D/get");
        setData(response.data);
        setFilteredData(response.data); // Initialize filteredData
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleFilterCriteriaChange = (event) => {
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

    const handlePageClick = ({ selected }) => {
        setCurrentPage(selected);
    };

    const offset = currentPage * recordsPerPage;
    const currentData = filteredData.slice(offset, offset + recordsPerPage);
    const pageCount = Math.ceil(filteredData.length / recordsPerPage);

    return (
        <div className='page'>
            <Header />
            <div className='content' style={{marginLeft: "-400px", marginTop: "100px"}}>
                <SidebarNTC />

                <div style={{ marginTop: "30px", background: "white", padding: "25px", borderRadius: "15px", marginLeft: "150px" }}>
                    <h2 style={{ marginLeft: "20px" }}>Donors List</h2>

                    <div style={{ marginLeft: "20px" }}>
                        <label>Filter by:</label>
                        <select value={filterCriteria} onChange={handleFilterCriteriaChange}>
                            <option value="">Select</option>
                            <option value="bloodGroup">Blood Group</option>
                            <option value="sex">Gender</option>
                        </select>
                    </div>

                    {filterCriteria === 'bloodGroup' && (
                        <div style={{ marginLeft: "20px" }}>
                            <label>Select Blood Group:</label>
                            <select name="bloodGroup" value={filters.bloodGroup} onChange={handleFilterChange}>
                                <option value="">All</option>
                                <option value="A">A</option>
                                <option value="B">B</option>
                                <option value="AB">AB</option>
                                <option value="O">O</option>
                            </select>
                        </div>
                    )}

                    {filterCriteria === 'sex' && (
                        <div style={{ marginLeft: "20px" }}>
                            <label>Select Gender:</label>
                            <select name="sex" value={filters.sex} onChange={handleFilterChange}>
                                <option value="">All</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>
                    )}
                
                <table className='styled-table' style={{ marginTop: "10px", marginLeft: "15px" }}>
                    <thead>
                        <tr>
                            <th style={{ textAlign: "center" }}>No.</th>
                            <th style={{ textAlign: "center" }}>DonorNo</th>
                            <th style={{ textAlign: "center" }}>Name</th>
                            <th style={{ textAlign: "center" }}>Gender</th>
                            <th style={{ textAlign: "center" }}>Age</th>
                            <th style={{ textAlign: "center" }}>Blood Group</th>
                            <th style={{ textAlign: "center" }}>TCID</th>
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
                  <div style={{marginLeft: "30px"}}>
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

export default Donorpage;
