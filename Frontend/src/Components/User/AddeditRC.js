import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import './AddeditTS.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import Header from '../Header/Header';

const initialState = {
    RCID: "",
    Hospital: "",
    Address: "",
    ContactNo: "",
    Email: "",
}

function AddeditRC() {
    const [state, setState] = useState(initialState);

    const { RCID, Hospital, Address, ContactNo, Email } = state;

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            console.log('Fetching data for ID:', id);  // Log the ID being fetched
            axios
                .get(`http://localhost:5000/api-RC/get/${id}`)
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
        if (!RCID || !Hospital || !Address || !ContactNo || !Email ) {
            toast.error("Please provide values for each input field");
        } else {
            if (!id) {
                axios.post("http://localhost:5000/api-RC/post", {
                    RCID, Hospital, Address, ContactNo, Email
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Recipient Center Added Successfully");
            } else {
                axios.put(`http://localhost:5000/api-RC/put/${id}`, {
                    RCID, Hospital, Address, ContactNo, Email
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Recipient Center Updated Successfully");
            }
                                
            setTimeout(() => navigate("/RC"), 500);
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
                <label htmlFor='RCID'>RCID</label>
                <input type='text' id='RCID' name='RCID' value={RCID || ""} onChange={handleInputChange} />

                <label htmlFor='Hospital'>Hospital</label>
                <input type='text' id='Hospital' name='Hospital' value={Hospital || ""} onChange={handleInputChange} />

                <label htmlFor='Address'>Address</label>
                <input type='text' id='Address' name='Address' value={Address || ""} onChange={handleInputChange} />

                <label htmlFor='ContactNo'>Contact No</label>
                <input type='number' id='ContactNo' name='ContactNo' value={ContactNo || ""} onChange={handleInputChange} />

                <label htmlFor='Email'>Email</label>
                <input type='email' id='Email' name='Email' value={Email || ""} onChange={handleInputChange} />

                <input type='submit' value={id ? "Update" : "save"} />
                <Link to="/RC">
                    <input type="button" value="Go Back" />
                </Link>
            </form>
        </div>
    </div>
    )
}

export default AddeditRC;
