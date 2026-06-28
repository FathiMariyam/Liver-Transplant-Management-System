import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import './AddeditTS.css';
import axios from 'axios';
import Header from '../Header/Header';
import { toast } from 'react-toastify';

const initialState = {
    TCID: "",
    TName: "",
    Hospital: "",
    ContactNo: "",
    Email: "",
}

function AddeditTC() {
    const [state, setState] = useState(initialState);

    const { TCID, TName, Hospital, ContactNo, Email } = state;

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            console.log('Fetching data for ID:', id);  // Log the ID being fetched
            axios
                .get(`http://localhost:5000/api-TC/get/${id}`)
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
        if (!TCID || !TName || !Hospital || !ContactNo || !Email ) {
            toast.error("Please provide values for each input field");
        } else {
            if (!id) {
                axios.post("http://localhost:5000/api-TC/post", {
                    TCID, TName, Hospital, ContactNo, Email
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Transplant Coordinator Added Successfully");
            } else {
                axios.put(`http://localhost:5000/api-TC/put/${id}`, {
                    TCID, TName, Hospital, ContactNo, Email
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Transplant Coordinator Updated Successfully");
            }
                                
            setTimeout(() => navigate("/TC"), 500);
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
                <label htmlFor='TCID'>TCID</label>
                <input type='text' id='TCID' name='TCID' value={TCID || ""} onChange={handleInputChange} />

                <label htmlFor='TName'>Name</label>
                <input type='text' id='TName' name='TName' value={TName || ""} onChange={handleInputChange} />

                <label htmlFor='Hospital'>Hospital</label>
                <input type='text' id='Hospital' name='Hospital' value={Hospital || ""} onChange={handleInputChange} />

                <label htmlFor='ContactNo'>Contact No</label>
                <input type='number' id='ContactNo' name='ContactNo' value={ContactNo || ""} onChange={handleInputChange} />

                <label htmlFor='Email'>Email</label>
                <input type='email' id='Email' name='Email' value={Email || ""} onChange={handleInputChange} />

                <input type='submit' value={id ? "Update" : "save"} />
                <Link to="/TC">
                    <input type="button" value="Go Back" />
                </Link>
            </form>
        </div>
    </div>
    )
}

export default AddeditTC;
