import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/SidebarTS';

function SendMessage() {
    const [message, setMessage] = useState('');
    const [receiverId, setReceiverId] = useState('');
    const navigate = useNavigate();

    const handleSend = async (e) => {
        e.preventDefault();
        const senderId = localStorage.getItem('SPID');
        console.log('Sender ID:', senderId); // Assume the logged-in user's ID is stored in localStorage

        try {
            const response = await axios.post('http://localhost:5000/messages', {
                sender_id: senderId,
                receiver_id: receiverId,
                message,
            });
            console.log('Response:', response); // Log the response to debug further
            if (response.status === 201) {
                toast.success('Message sent successfully');
                setMessage('');
                setReceiverId('');
                navigate('/MessageListTS');
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            console.error('Error details:', error);
            toast.error('Error sending message');
        }
    };

    return (
        <form onSubmit={handleSend}>
        <Header />
        <div style={{display: "flex"}}>
        
        <Sidebar />
        <div style={{marginLeft:"350px", marginTop: "150px", background: "white", padding: "25px", borderRadius: "15px", height: "300px", paddingLeft: "35px"}}>
            <div>
            <h3 style={{textAlign: "center"}}>New Message</h3>
                <label htmlFor="receiverId">To:</label>
                <input
                    type="text"
                    id="receiverId"
                    value={receiverId}
                    onChange={(e) => setReceiverId(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="message">Message:</label>
                <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />
            </div>
            <div style={{ display: "flex" }}>
                <button type="submit" style={{ marginLeft: "3px" }}>Send</button>
                    <Link to="/MessageListNTC">
                        <button style={{
                            marginLeft: "2px",
                            padding: "8px 17px",
                            backgroundColor: "gray",
                            borderRadius: "3px",
                            color: "white",
                            cursor: "pointer"
                        }}>Go Back</button>
                    </Link>
            </div>
            </div>
            </div>
        </form>
        
    );
}

export default SendMessage;
