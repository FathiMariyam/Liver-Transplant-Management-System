import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import '../User/View.css';

function ViewTS() {
    const [user, setUser] = useState({});

     // Retrieve SPID from local storage
  const SPID = localStorage.getItem('SPID');
  console.log('SPID:', SPID);

    useEffect(() => {
        if (SPID) {
        axios
        .get(`http://localhost:5000/api/get/${SPID}`)
        .then((resp) => {
            console.log('API response:', resp.data);
            setUser({ ...resp.data[0] });
        })
        .catch((error) => console.error('Error fetching data', error));
        }
    }, [SPID]);

  return (
    <div>
        <Header />
    
    <div style={{ marginTop: "90px", background: "white"}}>
        <div className='card'>
            <div className='card-header'>
                <p>Transplant Surgeon details</p>
            </div>
            <div className='container' style={{marginLeft: "-250px"}}>
                <strong>TSID: </strong>
                <span>{SPID}</span>
                <br />
                <br />
                <strong>Register No: </strong>
                <span>{user.RegisterNo}</span>
                <br />
                <br />
                <strong>Name: </strong>
                <span>{user.TName}</span>
                <br />
                <br />
                <strong>Email: </strong>
                <span>{user.Email}</span>
                <br />
                <br />
                <strong>Availability: </strong>
                <span>{user.Availability}</span>
                <br />
                <br />
                <strong>Experience: </strong>
                <span>{user.YearOfExperience}</span>
                <br />
                <br />
                <strong>Expertise Areas: </strong>
                <span>{user.AreasOfExpertise}</span>
                <br />
                <br />
                <strong>Surgical Skills: </strong>
                <span>{user.SurgicalSkills}</span>
                <br />
                <br />
                <Link to='/dashboard/TS'>
                    <div className='btn btn-edit'>Go Back</div>
                </Link>
            </div>
        </div>
    </div>
    </div>
  )
}

export default ViewTS