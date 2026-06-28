import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/SidebarNTC';
import '../User/Transplantsurgeon.css'

function MessageList() {
    const [messages, setMessages] = useState([]);
    const userId = localStorage.getItem('SPID'); // Assume the logged-in user's ID is stored in localStorage

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/messages/${userId}`);
                setMessages(response.data);
            } catch (error) {
                console.error('Error fetching messages', error);
            }
        };

        fetchMessages();
    }, [userId]);

    return (
        <div className='page'>
        <Header />
            <div style={{display: "flex", marginLeft: "-580px"}} className='content' >
            <Sidebar />
                <div style={{marginLeft:"350px", marginTop: "25px", background: "white", padding: "25px", borderRadius: "15px"}}>
                <h2  style={{marginLeft: "90px"}}>Messages</h2>
                <Link to="/SendMessageNTC">
                <button className="btn btn-add" style={{marginLeft: "15px"}}>Create New Message</button>
                </Link>
                    <ul>
                        {messages.map((msg) => (
                            <li key={msg.id}>
                                <strong>From:</strong> {msg.sender_id} <br />
                                <strong>To:</strong> {msg.receiver_id} <br />
                                <strong>Message:</strong> {msg.message} <br />
                                <strong>Timestamp:</strong> {msg.timestamp} <br /><br />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default MessageList;
