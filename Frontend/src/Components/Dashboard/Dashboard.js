
import React from 'react';
import DashboardNTC from '../Dashboard/DashboardNTC';
import DashboardRC from '../Dashboard/DashboardRC';
import DashboardTC from '../Dashboard/DashboardTC';
import DashboardTS from '../Dashboard/DashboardTS';

const Dashboard = () => {
    const getRole = () => {
        const token = localStorage.getItem('token');
        if (!token) return null;

        try {
            const { role } = JSON.parse(atob(token.split('.')[1])); // Decode JWT payload
            return role;
        } catch (e) {
            console.error("Invalid token");
            return null;
        }
    };

    const role = getRole();

    switch (role) {
        case 'admin':
            return <DashboardNTC />;
        case 'transplant_coordinator':
            return <DashboardTC />;
        case 'recipient_center':
            return <DashboardRC />;
        case 'transplant_surgeon':
            return <DashboardTS />;
        default:
            return <div>Unauthorized</div>;
    }
};

export default Dashboard;
