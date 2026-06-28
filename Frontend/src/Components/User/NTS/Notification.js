import React, { useState, useEffect } from 'react';
import { FaBell } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Notification.css';

const NotificationSystem = () => {
    const [notifications, setNotifications] = useState([]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [hasNewNotification, setHasNewNotification] = useState(false);

    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8080');

        ws.onopen = () => {
            console.log('WebSocket connection established');
        };

        ws.onmessage = (event) => {
            const message = JSON.parse(event.data);
            console.log('Received message:', message);
            if (message.type === 'new_donor') {
                setNotifications(prev => [...prev, message.donor]);
                setHasNewNotification(true);
                toast.success(`New Donor Added: ID ${message.donor.DID}`);
            }
        };

        ws.onclose = () => {
            console.log('WebSocket connection closed');
        };

        return () => {
            ws.close();
        };
    }, []);

    const toggleDialog = () => {
        setIsDialogOpen(!isDialogOpen);
        setHasNewNotification(false);
    };

    return (
        <div className="notification-container">
            <ToastContainer />
            <button className="notification-icon" onClick={toggleDialog}>
                <FaBell />
                {hasNewNotification && <span className="notification-badge"></span>}
            </button>
            {isDialogOpen && (
                <div className="notification-dialog">
                    <h2 style={{textAlign: "center"}}>Notifications</h2>
                    <ul>
                        {notifications.map((donor, index) => (
                            <li key={index}>New Donor Added: ID {donor.DID}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default NotificationSystem;
