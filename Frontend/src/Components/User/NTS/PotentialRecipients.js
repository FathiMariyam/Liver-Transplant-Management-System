import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import Header from '../../Header/Header';
import Sidebar from '../../Sidebar/SidebarNTC';


const PotentialRecipients = () => {
    const [donorId, setDonorId] = useState('');
    const [recipients, setRecipients] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        setDonorId(e.target.value);
    };

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!donorId) {
            toast.error('Please enter a Donor ID');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.get(`http://localhost:5000/api/match-recipients/${donorId}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            setRecipients(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching recipient data:', error);
            toast.error('Failed to fetch recipient data');
            setLoading(false);
        }
    };

    return (
        <div>
        <Header />
        <div style={{display: "flex", marginTop: "80px", marginLeft: "-450px"}}>
        <Sidebar />
        <div style={{marginLeft: "420px", background: "white", padding: "35px", marginTop: "20px", borderRadius: "15px"}}>
            <h2 style={{marginLeft: "5px"}}>Search Potential Recipients</h2>
            <br />
            <form onSubmit={handleSearch}>
                <div>
                    <label htmlFor="donorId">Donor ID:</label>
                    <input
                        type="text"
                        id="donorId"
                        name="donorId"
                        value={donorId}
                        onChange={handleInputChange}
                    />
                </div>
                <button type="submit">Search</button>
            </form>
            {loading ? (
                <p>Loading...</p>
            ) : (
                recipients.length > 0 ? (
                    <div>
                        <h3>Potential Recipients</h3>
                        <br />
                        <ul>
                            {recipients.map((recipient) => (
                                <li key={recipient.RID}>
                                    {recipient.RName} ({recipient.RID}) - MELD Score: {recipient.MELDScore}
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <p>No matching recipients found</p>
                )
            )}
        </div>
        </div>
        </div>
    );
};

export default PotentialRecipients;
