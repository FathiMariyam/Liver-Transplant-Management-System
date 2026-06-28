import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import './AddeditTS.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import Header from '../Header/Header';

const initialState = {
    TSID: "",
    RegisterNo: "",
    TName: "",
    Email: "",
    Availability: "", 
    YearOfExperience: "",
    AreasOfExpertise: "",
    SurgicalSkills: ""
}

function AddeditTS() {
    const [state, setState] = useState(initialState);

    const { TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills } = state;

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            console.log('Fetching data for ID:', id);  // Log the ID being fetched
            axios
                .get(`http://localhost:5000/api/get/${id}`)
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

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!TSID || !RegisterNo || !TName || !Email || !Availability || !YearOfExperience || !AreasOfExpertise || !SurgicalSkills) {
            toast.error("Please provide values for each input field");
        } else {
            if (!id) {
                axios.post("http://localhost:5000/api/post", {
                    TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Transplant Surgeon Added Successfully");
            } else {
                axios.put(`http://localhost:5000/api/put/${id}`, {
                    TSID, RegisterNo, TName, Email, Availability, YearOfExperience, AreasOfExpertise, SurgicalSkills
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Transplant Surgeon Updated Successfully");
            }
               
            setTimeout(() => navigate("/TS"), 500);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setState({ ...state, [name]: value });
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
                onSubmit={handleSubmit}
            >
                <label htmlFor='TSID'>TSID</label>
                <input type='text' id='TSID' name='TSID' value={TSID || ""} onChange={handleInputChange} />

                <label htmlFor='RegisterNo'>Register No</label>
                <input type='number' id='RegisterNo' name='RegisterNo' value={RegisterNo || ""} onChange={handleInputChange} />

                <label htmlFor='TName'>Name</label>
                <input type='text' id='TName' name='TName' value={TName || ""} onChange={handleInputChange} />

                <label htmlFor='Email'>Email</label>
                <input type='email' id='Email' name='Email' value={Email || ""} onChange={handleInputChange} />

                <label htmlFor='Availability'>Availability</label>
                <input type='text' id='Availability' name='Availability' value={Availability || ""} onChange={handleInputChange} />

                <label htmlFor='YearOfExperience'>Experience</label>
                <input type='text' id='YearOfExperience' name='YearOfExperience' value={YearOfExperience || ""} onChange={handleInputChange} />

                <label htmlFor='AreasOfExpertise'>Expertise Areas</label>
                <input type='text' id='AreasOfExpertise' name='AreasOfExpertise' value={AreasOfExpertise || ""} onChange={handleInputChange} />

                <label htmlFor='SurgicalSkills'>Surgical Skills</label>
                <input type='text' id='SurgicalSkills' name='SurgicalSkills' value={SurgicalSkills || ""} onChange={handleInputChange} />

                <input type='submit' value={id ? "Update" : "save"} />
                <Link to="/TS">
                    <input type="button" value="Go Back" />
                </Link>
            </form>
        </div>
        </div>
    )
}

export default AddeditTS;
