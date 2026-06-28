import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import '../Recipient/View.css';

function View() {
    const [user, setUser] = useState({});

    const {id} = useParams();

    useEffect(() => {
        axios
        .get(`http://localhost:5000/api-RT/get/${id}`)
        .then((resp) => setUser({ ...resp.data[0] }));
    }, [id]);

  return (
    <div>
    <Header />
    <div style={{ marginTop: "130px"}}>
            <div className='card-header'  style={{marginLeft: "5px"}}>
                <p> Recipient Details</p>
            </div>
        <div className='card'>
            
            <div className='container'>
            <h2 style={{marginLeft: "6px", marginTop: "4px"}}> Personal Information </h2>
            <br />
                <strong>RID: </strong>
                <span>{id}</span>
                <br />
                <br />
                <strong>Name: </strong>
                <span>{user.RName}</span>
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
                <strong>Sex: </strong>
                <span>{user.Sex}</span>
                <br />
                <br /><strong>DOB: </strong>
                <span>{user.DOB}</span>
                <br />
                <br />
                <strong>Age: </strong>
                <span>{user.Age}</span>
                <br />
                <br />
            </div>

            <div className='container'>
            <h2 style={{marginLeft: "6px", marginTop: "2px"}}>Medical Information</h2>
            
            <strong>Blood Group: </strong>
                <span>{user.Blood_Group}</span>
                <br />
                <br />
                <div style={{display: "flex"}}>
                <strong>Height: </strong>
                <span>{user.Height}</span>
                <br />
                <br />
                <strong style={{marginLeft: "5px"}}>Weight: </strong>
                <span>{user.Weight}</span>
                <br />
                <br />
                </div>
                <strong>BMI: </strong>
                <span>{user.BMI}</span>
                <br />
                <br />
                <strong>Waist Circumference: </strong>
                <span>{user.Waist}</span>
                <br />
                <br /><strong>Cause for cirrhosis: </strong>
                <span>{user.CFC}</span>
                <br />
                <br />
                <strong>Indication for LT: </strong>
                <span>{user.ILT}</span>
                <br />
                <br />
                <div style={{display: "flex"}}>
                <strong>Child Score: </strong>
                <span>{user.CHILDScore}</span>
                <br />
                <br />
                <strong style={{marginLeft: "5px"}}>Meld Score: </strong>
                <span>{user.MELDScore}</span>
                <br />
                <br />
                <br />
                </div>
                <strong>Comorbidities: </strong>
                <span>{user.Comorbidities}</span>
                <br />
                <br />
            </div>

            <div className='container'>
            <h2 style={{marginLeft: "6px", marginTop: "4px"}}>Referrals</h2>
            <br/>
                <strong>Cardio Referrals: </strong>
                <span>{user.Cardio}</span>
                <br />
                <br />
                <strong>Nephrologist: </strong>
                <span>{user.Nephrologist}</span>
                <br />
                <br />
                <strong>Nutrition: </strong>
                <span>{user.Nutrition}</span>
                <br />
                <br />
                <strong>Physician: </strong>
                <span>{user.Physician}</span>
                <br />
                <br />
                <strong>Psychiatrist: </strong>
                <span>{user.Psychiatrist}</span>
                <br />
                <br />
                <strong>OMF Surgeon: </strong>
                <span>{user.OMFSurgeon}</span>
                <br />
                <br />
                <strong>Anesthetic: </strong>
                <span>{user.Anesthetic}</span>
                <br />
                <br />
                <strong>Endocrinologist: </strong>
                <span>{user.Endocrinologist}</span>
                <br />
                <br />
            </div>

                
            </div>
                <Link to='/RCpage'>
                    <div className='btn btn-edit' style={{marginLeft: "450px"}}>Go Back</div>
                </Link>
        </div>
    </div>
    
  )
}

export default View