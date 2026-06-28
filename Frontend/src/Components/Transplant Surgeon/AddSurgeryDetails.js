import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import '../User/AddeditTS.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import Header from '../Header/Header';

const initialState = {
    SurgeryID: "",
    RID: "",
    DID: "",
    TSID: "",
    TransplantUnit: "ragama",
    SurgeryDate: "",
    Complications: "",
    Status: "Success",
}

function AddeditSurgery() {
    const [state, setState] = useState(initialState);

    const { SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status } = state;

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            console.log('Fetching data for ID:', id);
            const token = localStorage.getItem('token');

            axios.get(`http://localhost:5000/api-Surgery/get/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            .then((resp) => {
                console.log('API response:', resp.data);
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
        if (!SurgeryID || !RID || !DID || !TSID || !TransplantUnit || !SurgeryDate || !Complications || !Status ) {
            toast.error("Please provide values for each input field");
        } else {
            const token = localStorage.getItem('token');

            if (!id) {
                axios.post("http://localhost:5000/api-Surgery/post", {
                    SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status
                }, {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
                .then(() => {
                    setState(initialState);
                    toast.success("Surgery Details Added Successfully");
                })
                .catch((err) => toast.error(err.response.data));
            } else {
                axios.put(`http://localhost:5000/api-Surgery/put/${id}`, {
                    SurgeryID, RID, DID, TSID, TransplantUnit, SurgeryDate, Complications, Status
                }, {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
                .then(() => {
                    setState(initialState);
                    toast.success("Surgery Details Updated Successfully");
                })
                .catch((err) => toast.error(err.response.data));
            }

            setTimeout(() => navigate("/SurgeryDetails"), 500);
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
                    <label htmlFor='SurgeryID'>Surgery ID</label>
                    <input type='number' id='SurgeryID' name='SurgeryID' value={SurgeryID || ""} onChange={handleInputChange} />

                    <label htmlFor='RID'>RID</label>
                    <input type='text' id='RID' name='RID' value={RID || ""} onChange={handleInputChange} />

                    <label htmlFor='DID'>DID</label>
                    <input type='text' id='DID' name='DID' value={DID || ""} onChange={handleInputChange} />

                    <label htmlFor='TSID'>TSID</label>
                    <input type='text' id='TSID' name='TSID' value={TSID || ""} onChange={handleInputChange} />

                    <label>Transplant Unit:</label>
                    <input type="radio" id="ragama" name="TransplantUnit" value="ragama" checked={state.Status === 'ragama'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                    <label htmlFor="ragama">Ragama</label>
                    <input type="radio" id="colombo" name="TransplantUnit" value="colombo" checked={state.Status === 'colombo'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                    <label htmlFor="colombo">Colombo</label>
                    <input type="radio" id="kandy" name="TransplantUnit" value="kandy" checked={state.Status === 'kandy'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                    <label htmlFor="kandy">Kandy</label>

                    <label htmlFor='SurgeryDate'>Surgery Date</label>
                    <input type='date' id='SurgeryDate' name='SurgeryDate' value={SurgeryDate || ""} onChange={handleInputChange} />

                    <label htmlFor='Complications'>Complications</label>
                    <input type='text' id='Complications' name='Complications' value={Complications || ""} onChange={handleInputChange} />

                    <label>Status:</label>
                    <input type="radio" id="success" name="Status" value="success" checked={state.Status === 'success'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                    <label htmlFor="success">Success</label>
                    <input type="radio" id="unsuccess" name="Status" value="unsuccess" checked={state.Status === 'unsuccess'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                    <label htmlFor="unsuccess">Unsuccess</label>

                    <input type='submit' value={id ? "Update" : "Save"} />
                    <Link to="/SurgeryDetails">
                        <input type="button" value="Go Back" />
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default AddeditSurgery;
