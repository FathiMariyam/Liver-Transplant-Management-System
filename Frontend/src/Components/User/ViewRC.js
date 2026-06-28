import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import './View.css';

function ViewRC() {
    const [user, setUser] = useState({});

    const {id} = useParams();

    useEffect(() => {
        axios
        .get(`http://localhost:5000/api-RC/get/${id}`)
        .then((resp) => setUser({ ...resp.data[0] }));
    }, [id]);

  return (
    <div>
    <Header />
    <div style={{ marginTop: "40px"}}>
        <div className='card'>
            <div className='card-header'>
                <p>Recipient Center details</p>
            </div>
            <div className='container'>
                <strong>RCID: </strong>
                <span>{id}</span>
                <br />
                <br />
                <strong>Hospital: </strong>
                <span>{user.Hospital}</span>
                <br />
                <br />
                <strong>Address: </strong>
                <span>{user.Address}</span>
                <br />
                <br />
                <strong>Contact No: </strong>
                <span>{user.ContactNo}</span>
                <br />
                <br />
                <strong>Email: </strong>
                <span>{user.Email}</span>
                <br />
                <br />
            
                <Link to='/RC'>
                    <div className='btn btn-edit'>Go Back</div>
                </Link>
            </div>
        </div>
    </div>
    </div>
  )
}

export default ViewRC