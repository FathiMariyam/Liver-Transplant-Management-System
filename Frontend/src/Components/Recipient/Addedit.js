import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import { toast } from 'react-toastify';
import "../Recipientform/Recipientform.css";

const initialState = {
    RCID: '', RID: '', RName: '', Address: '', ContactNo: '', Sex: 'male', DOB: '', Age: '',
    Blood_Group: 'A', Height: '', Weight: '', BMI: '', Waist: '', CFC: '', ILT: '', CHILDScore: '', MELDScore: '', Comorbidities: '',
    Cardio: 0, Nephrologist: 0, Nutrition: 0, Physician: 0, Psychiatrist: 0, OMFSurgeon: 0, Anesthetic: 0, Endocrinologist: 0
}

function Addedit() {
    const [state, setState] = useState(initialState);

    const { RCID, RID, RName, Address, ContactNo, Sex, DOB, Age, Blood_Group, Height, Weight,
            BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities, Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist } = state;

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            console.log('Fetching data for ID:', id);  // Log the ID being fetched
            axios
                .get(`http://localhost:5000/api-RT/get/${id}`)
                .then((resp) => {
                    console.log('API response:', resp.data);  // Log the response from the API
                    if (resp.data.length > 0) {
                        setState({ ...resp.data[0] });
                    }
                })
                .catch((err) => {
                    console.error('Error fetching data:', err);
                    toast.error('Error fetching data');
                });
        }
    }, [id]);

    const handleSubmit = async (e) => { // Change to async function
        e.preventDefault();
        if (!RID || !RName || !Address || !ContactNo || !DOB || !Height || !Weight || !BMI || !Waist || !RCID ) {
            toast.error("Please provide values");
            window.scrollTo(0, 0);
        } else {
            try {
                const { data } = await axios.get(`http://localhost:5000/api-RT/check-rid/${RID}`);
                if (data.exists && !id) {
                    toast.error("RID already exists");
                    window.scrollTo(0, 0);
                    return;
                }
            } catch (err) {
                toast.error("Error checking RID");
                window.scrollTo(0, 0);
                return;
            }
            if (!id) {
                axios.post("http://localhost:5000/api-RT/post", {
                    RCID, RID, RName, Address, ContactNo, Sex, DOB, Age, Blood_Group, Height, Weight,
                    BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities, Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist
                })
                .then(() => {
                    setState(initialState);
                    toast.success("Recipient Added Successfully");
                })
                .catch((err) => toast.error(err.response.data));
            } else {
                axios.put(`http://localhost:5000/api-RT/put/${id}`, {
                    RCID, RID, RName, Address, ContactNo, Sex, DOB, Age, Blood_Group, Height, Weight,
                    BMI, Waist, CFC, ILT, CHILDScore, MELDScore, Comorbidities, Cardio, Nephrologist, Nutrition, Physician, Psychiatrist, OMFSurgeon, Anesthetic, Endocrinologist
                })
                .then(() => {
                    setState(initialState);
                    toast.success("Recipient Updated Successfully");
                })
                .catch((err) => toast.error(err.response.data));
            }
                                
            setTimeout(() => navigate("/dashboard/RC"), 500);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setState({ ...state, [name]: checked ? 1 : 0 });
        } else {
            setState({ ...state, [name]: value });
        }
    };

    return (
        <div>
            <Header />
        
        <div style={{ marginTop: "100px" }} className='form'>
            <form style={{
                margin: "auto",
                padding: "15px",
                maxWidth: "400px",
                alignContent: "center"
            }}
                onSubmit={handleSubmit} enctype="multipart/form-data">
                <h1 className='title'> RECIPIENT FORM </h1>
                <div className='container' style={{height: "640px"}}>
                <div>
                <label htmlFor='RCID'>RCID:</label>
                <input type='text' id='RCID' name='RCID' value={state.RCID} onChange={handleInputChange} />
                </div>
                <h2 className='sub-title' style={{marginLeft: "15px"}}>Personal Information</h2>
                <br />
                <div>
                <label htmlFor='RID'>RID:</label>
                <input type='text' id='RID' name='RID' value={state.RID} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='RName'>Name:</label>
                <input type='text' id='RName' name='RName' value={state.RName} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Address'>Address:</label>
                <input type='text' id='Address' name='Address' value={state.Address} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='ContactNo'>Contact No:</label>
                <input type='number' id='ContactNo' name='ContactNo' value={state.ContactNo} onChange={handleInputChange} />
                </div>
                
                <div>
                <label>Sex:</label>
                <input type="radio" id="male" name="Sex" value="male" checked={state.Sex === 'male'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="male">Male</label>
                <input type="radio" id="female" name="Sex" value="female" checked={state.Sex === 'female'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="female">Female</label>
                </div>
                <div>
                <label htmlFor='DOB'>DOB:</label>
                <input type='date' id='DOB' name='DOB' value={state.DOB} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Age'>Age:</label>
                <input type='number' id='Age' name='Age' value={state.Age} onChange={handleInputChange} />
                </div>
                </div>

                
                <div className='container' style={{height: "860px", paddingTop: "10px"}}>
                <h2 className='sub-title' style={{marginLeft: "15px"}}>Medical Information</h2>
                <br />
                <div>
                <label>Blood Group:</label>
                <input type="radio" id="bloodA" name="Blood_Group" value="A" checked={state.Blood_Group === 'A'} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                <label htmlFor="bloodA" >A</label>
                <input type="radio" id="bloodB" name="Blood_Group" value="B" checked={state.Blood_Group === 'B'} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                <label htmlFor="bloodB">B</label>
                <input type="radio" id="bloodAB" name="Blood_Group" value="AB" checked={state.Blood_Group === 'AB'} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                <label htmlFor="bloodAB">AB</label>
                <input type="radio" id="bloodO" name="Blood_Group" value="O" checked={state.Blood_Group === 'O'} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                <label htmlFor="bloodO">O</label>
                </div>
                <div>
                <label htmlFor='Height'>Height:</label>
                <input type='number' id='Height' name='Height' value={state.Height} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Weight'>Weight:</label>
                <input type='number' id='Weight' name='Weight' value={state.Weight} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='BMI'>BMI:</label>
                <input type='number' id='BMI' name='BMI' value={state.BMI} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Waist'>Waist Circumference:</label>
                <input type='number' id='Waist' name='Waist' value={state.Waist} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='CFC'>Cause for cirrhosis:</label>
                <input type='text' id='CFC' name='CFC' value={state.CFC} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='ILT'>Indication for LT:</label>
                <input type='number' id='ILT' name='ILT' value={state.ILT} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='CHILDScore'>Child Score:</label>
                <input type='number' id='CHILDScore' name='CHILDScore' value={state.CHILDScore} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='MELDScore'>Meld Score:</label>
                <input type='number' id='MELDScore' name='MELDScore' value={state.MELDScore} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Comorbidities'>Comorbidities:</label>
                <input type='text' id='Comorbidities' name='Comorbidities' value={state.Comorbidities} onChange={handleInputChange} />
                </div>
            </div>
                
                <div className='container' style={{height: "280px", width: "350px"}}>
                <h2 className='sub-title'  style={{marginTop: "5px", marginLeft: "75px"}}>Referrals</h2>
                <br />
                <div className='referrals'>
            <div>
                <div>
                <label htmlFor='Cardio'>Cardio</label>
                <input type='checkbox' id='Cardio' name='Cardio' checked={state.Cardio} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
                <div>
                <label htmlFor='Nephrologist'>Nephrologist</label>
                <input type='checkbox' id='Nephrologist' name='Nephrologist' checked={state.Nephrologist} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
                <div>
                <label htmlFor='Nutrition'>Nutrition</label>
                <input type='checkbox' id='Nutrition' name='Nutrition' checked={state.Nutrition} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
                <div>
                <label htmlFor='Physician'>Physician</label>
                <input type='checkbox' id='Physician' name='Physician' checked={state.Physician} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
            </div>
            <div style={{marginLeft: "10px", marginRight: "1px"}}>
                <div>
                <label htmlFor='Psychiatrist'>Psychiatrist</label>
                <input type='checkbox' id='Psychiatrist' name='Psychiatrist' checked={state.Psychiatrist} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
                <div>
                <label htmlFor='OMFSurgeon'>OMF Surgeon</label>
                <input type='checkbox' id='OMFSurgeon' name='OMFSurgeon' checked={state.OMFSurgeon} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
                <div>
                <label htmlFor='Anesthetic'>Anesthetic</label>
                <input type='checkbox' id='Anesthetic' name='Anesthetic' checked={state.Anesthetic} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
                <div>
                <label htmlFor='Endocrinologist'>Endocrinologist</label>
                <input type='checkbox' id='Endocrinologist' name='Endocrinologist' checked={state.Endocrinologist} onChange={handleInputChange} style={{marginLeft: "10px"}}/>
                </div>
            </div>
            </div>
        </div>
        <input type='submit' value={id ? "Update" : "save"} />
            <Link to="/dashboard/RC">
                <input type="button" value="Go Back" />
            </Link>
        </form>
        </div>
    </div>
    )
}

export default Addedit;
