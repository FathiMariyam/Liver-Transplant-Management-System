import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../Header/Header';
import SidebarNTC from '../../Sidebar/SidebarNTC';
import './TransplantReport.css'; // Add CSS for styling

const TransplantReport = () => {
    const [report, setReport] = useState({
        totalTransplants: 0,
        successfulTransplants: 0,
        unsuccessfulTransplants: 0,
        waitlistCount: 0
    });

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await axios.get('http://localhost:5000/report');
                setReport(response.data);
            } catch (error) {
                console.error('Error fetching report:', error);
            }
        };

        fetchReport();
    }, []);

    return (
        <div>
            <Header />
            <div className='page' style={{marginTop: "70px", marginLeft: "-570px"}}>
                <SidebarNTC />
                <div className='content' >
                    
                    <div className='report-card' style={{marginLeft: "150px"}}>
                    <h2 style={{marginLeft: "8px"}}>Transplant Report</h2>
                    <br />
                        <p><strong>Total Transplants:</strong> {report.totalTransplants}</p>
                        <p><strong>Successful Transplants:</strong> {report.successfulTransplants}</p>
                        <p><strong>Unsuccessful Transplants:</strong> {report.unsuccessfulTransplants}</p>
                        <p><strong>Current Waitlist Count:</strong> {report.waitlistCount}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransplantReport;
