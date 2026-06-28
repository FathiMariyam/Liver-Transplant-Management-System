import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import './View.css';

function ViewTS() {
    const [user, setUser] = useState({});

    const {id} = useParams();

    useEffect(() => {
        axios
        .get(`http://localhost:5000/api/get/${id}`)
        .then((resp) => setUser({ ...resp.data[0] }));
    }, [id]);

  return (
    <div>
        <Header />
    
    <div style={{ marginTop: "40px"}}>
        <div className='card'>
            <div className='card-header'>
                <p>Transplant Surgeon details</p>
            </div>
            <div className='container'>
                <strong>TSID: </strong>
                <span>{id}</span>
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
                <Link to='/TS'>
                    <div className='btn btn-edit'>Go Back</div>
                </Link>
            </div>
        </div>
    </div>
    </div>
  )
}

export default ViewTS