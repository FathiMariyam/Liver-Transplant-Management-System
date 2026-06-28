import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import '../User/View.css';

function ViewRC() {
    const [user, setUser] = useState({});

    // Retrieve SPID from local storage
  const SPID = localStorage.getItem('SPID');
  console.log('SPID:', SPID);

  useEffect(() => {
    if (SPID) {
      axios
        .get(`http://localhost:5000/api-RC/get/${SPID}`)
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
    <div style={{ marginTop: "90px"}}>
        <div className='card'>
            <div className='card-header' style={{marginTop: "25px"}}>
                <p>Recipient Center details</p>
            </div>
            <div className='container'>
                <strong>RCID: </strong>
                <span>{SPID}</span>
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
            
                <Link to='/dashboard/RC'>
                    <div className='btn btn-edit'>Go Back</div>
                </Link>
            </div>
        </div>
    </div>
    </div>
  )
}

export default ViewRC