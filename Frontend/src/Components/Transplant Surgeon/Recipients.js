import React, {useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import axios from "axios";
import Header from '../Header/Header';
import SidebarNTC from '../Sidebar/SidebarTS';
import '../User/Transplantsurgeon.css';


function ViewRecipient() {
    const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filterCriteria, setFilterCriteria] = useState('');
  const [filters, setFilters] = useState({
    bloodGroup: '',
    sex: ''
  });

  const loadData = async () => {
    const response = await axios.get("http://localhost:5000/api-RT/get");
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
      filtered = filtered.filter(recipient => recipient.Blood_Group === newFilters.bloodGroup);
    }

    if (newFilters.sex) {
      filtered = filtered.filter(recipient => recipient.Sex === newFilters.sex);
    }

    setFilteredData(filtered);
  };

  return (
    <div className='page'>
      <Header />
      <div className='content' style={{marginLeft: "-160px"}}>
        <SidebarNTC />

        <div style={{ marginTop: "50px" }}>
          <h2 style={{ marginLeft: "150px" }}>Recipients List</h2>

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
            <div>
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
                <th style={{ textAlign: "center" }}>RCID</th>
                <th style={{ textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={item.RID}>
                  <th scope='row'>{index + 1}</th>
                  <td>{item.RID}</td>
                  <td>{item.RName}</td>
                  <td>{item.Sex}</td>
                  <td>{item.Age}</td>
                  <td>{item.Blood_Group}</td>
                  <td>{item.RCID}</td>
                  <td>
                    <Link to={`/view-R/${item.RID}`}>
                      <button className='btn btn-view'>View</button>
                    </Link>
                  </td>
                </tr>
                
              ))}
            </tbody>
          </table>
          
        </div>
      </div>
    
  );
}

export default ViewRecipient