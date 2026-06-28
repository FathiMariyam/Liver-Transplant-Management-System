import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import './ViewTC.css';

function ViewTC() {
    const [user, setUser] = useState({});

    const {id} = useParams();

    useEffect(() => {
        axios
        .get(`http://localhost:5000/api-TC/get/${id}`)
        .then((resp) => setUser({ ...resp.data[0] }));
    }, [id]);

  return (
    <div>
    <Header />
    <div style={{ marginTop: "200px"}}>
        <div className='card' style={{height: "400px", width: "400px", display: 'block'}}>
            <div className='card-header' style={{marginLeft: "15px", width: "330px"}}>
                <p>Transplant Coordinator details</p>
            </div>
            <div className='container' style={{height: "290px", marginLeft: "7px" }}>
                <strong>TCID: </strong>
                <span>{id}</span>
                <br />
                <br />
                <strong>Name: </strong>
                <span>{user.TName}</span>
                <br />
                <br />
                <strong>Hospital: </strong>
                <span>{user.Hospital}</span>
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
            
                <Link to='/TC'>
                    <div className='btn btn-edit'>Go Back</div>
                </Link>
            </div>
        </div>
    </div>
</div>
  )
}

export default ViewTC