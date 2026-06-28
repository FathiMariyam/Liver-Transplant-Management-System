import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import Header from '../Header/Header';
import Sidebar from '../Sidebar/Sidebar';
import '../User/Transplantsurgeon.css';
import { jwtDecode } from 'jwt-decode';

function Recipient() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filterCriteria, setFilterCriteria] = useState('');
  const [filters, setFilters] = useState({
    bloodGroup: '',
    sex: ''
  });
  const [spid, setSpid] = useState('');

  useEffect(() => {
    const fetchRecipients = async () => {
      try {
        const token = localStorage.getItem('token');
        console.log('Token:', token); // Debug log
        const decodedToken = jwtDecode(token);
        setSpid(decodedToken.SPID);

        const response = await axios.get('http://localhost:5000/api/recipients', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log('API response:', response.data); // Debug log

        setData(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error('Error fetching recipients:', error);
      }
    };

    fetchRecipients();
  }, []);

  const deleteRecipient = async (id) => {
    if (window.confirm("Are you sure that you wanted to delete that recipient?")) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/recipients/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        toast.success("Recipient deleted successfully");
        // Update the state to remove the deleted recipient
        setData(prevData => prevData.filter(item => item.RID !== id));
        setFilteredData(prevData => prevData.filter(item => item.RID !== id));
      } catch (error) {
        console.error('Error deleting recipient:', error);
        toast.error("Failed to delete recipient");
      }
    }
  };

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
      filtered = filtered.filter(recipient => recipient.Blood_Group === newFilters.bloodGroup);
    }

    if (newFilters.sex) {
      filtered = filtered.filter(recipient => recipient.Sex === newFilters.sex);
    }
    console.log('Filtered data:', filtered); // Debug log
    setFilteredData(filtered);
  };

  return (
    <div className='page'>
      <Header />
      <div className='content' style={{marginLeft: "-120px"}}>
        <Sidebar />

        <div style={{ marginTop: "50px" }}>
        <h3 style={{ marginLeft: "80px" }}>Hi, {spid}!</h3>
          <h2 style={{ marginLeft: "150px" }}>Recipients List</h2>

        
          <Link to="/AddRecipient">
            <button className='btn btn-add'>add</button>
          </Link>

          <div style={{marginLeft: "150px"}}>
            <label>Filter by:</label>
            <select value={filterCriteria} onChange={handleFilterCriteriaChange}>
              <option value="">Select</option>
              <option value="bloodGroup">Blood Group</option>
              <option value="sex">Gender</option>
            </select>
          </div>
       
          {filterCriteria === 'bloodGroup' && (
            <div style={{marginLeft: "150px"}}>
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
            <div style={{marginLeft: "150px"}}>
              <label>Select Gender:</label>
              <select name="sex" value={filters.sex} onChange={handleFilterChange}>
                <option value="">All</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          )}
        </div>
        
          <table className='styled-table' style={{marginTop: "120px"}}>
            <thead>
              <tr>
                <th style={{ textAlign: "center" }}>No.</th>
                <th style={{ textAlign: "center" }}>RID</th>
                <th style={{ textAlign: "center" }}>Name</th>
                <th style={{ textAlign: "center" }}>Gender</th>
                <th style={{ textAlign: "center" }}>Age</th>
                <th style={{ textAlign: "center" }}>Blood Group</th>
                <th style={{ textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
              filteredData.map((item, index) => (
                <tr key={item.RID}>
                  <th scope='row'>{index + 1}</th>
                  <td>{item.RID}</td>
                  <td>{item.RName}</td>
                  <td>{item.Sex}</td>
                  <td>{item.Age}</td>
                  <td>{item.Blood_Group}</td>
                  <td>
                    <Link to={`/update-R/${item.RID}`}>
                      <button className='btn btn-edit'>Edit</button>
                    </Link>
                    <button className='btn btn-delete' onClick={() => deleteRecipient(item.RID)}>Delete</button>
                    <Link to={`/view-RT/${item.RID}`}>
                      <button className='btn btn-view'>View</button>
                    </Link>
                  </td>
                </tr>    
              ))
              ) : (
                <tr>
                <td colSpan="7" style={{textAlign: "center"}}>No recipients found</td>
                </tr>
              )}
            </tbody>
          </table>
          
        </div>
      </div>
    
  );
}

export default Recipient;
