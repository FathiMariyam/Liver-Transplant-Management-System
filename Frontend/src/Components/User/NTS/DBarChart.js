import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import axios from 'axios';
import { toast } from 'react-toastify';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


const BarChart = () => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    toast.error('No token found');
                    return;
                }
                const response = await axios.get('http://localhost:5000/api/donors-count', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                const data = response.data;
                const labels = data.map(item => item.TCID);
                const donorCounts = data.map(item => item.donorCount);

                setChartData({
                    labels,
                    datasets: [{
                        label: 'Donor Count',
                        data: donorCounts,
                        backgroundColor: 'rgba(75, 192, 192, 0.6)',
                        borderColor: 'rgba(75, 192, 192, 1)',
                        borderWidth: 1
                    }]
                });
            } catch (error) {
                console.error('Error fetching donor counts:', error);
                toast.error('Failed to fetch donor counts');
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h2>Donor Count by Hospital</h2>
            {chartData ? (
                <Bar data={chartData} options={{
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'Donor Count by hospital',
                        },
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }} />
            ) : <p>Loading...</p>}
        </div>
    );
};

export default BarChart;
