import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const UsersChart = () => {
  const [userCounts, setUserCounts] = useState({});
  const roles = ['transplant_coordinator', 'transplant_surgeon', 'recipient_center']; // Adjust roles as needed

  useEffect(() => {
    const fetchData = async () => {
      try {
        const promises = roles.map(async (role) => {
          const response = await fetch(`http://localhost:5000/api/users/active/${role}`);
          // Check for successful response
          if (!response.ok) {
            throw new Error(`API request failed with status: ${response.status}`);
          }
          const data = await response.json(); // Parse only if successful
          return { role, count: data.count };
        });
        const results = await Promise.all(promises);
        setUserCounts(results.reduce((acc, curr) => ({ ...acc, [curr.role]: curr.count }), {}));
      } catch (err) {
        console.error('Error fetching active users:', err);
        // Handle the error gracefully (e.g., display an error message)
      }
    };
  
    fetchData();
  }, []);

  const data = {
    labels: roles,
    datasets: [
      {
        label: 'Active Users',
        data: roles.map((role) => userCounts[role] || 0), // Handle missing data gracefully
        backgroundColor: ['#FFCC99', '#FF6699', '#66B3FF', '#99FF99'],
        hoverBackgroundColor: ['#FF9966', '#FF3366', '#3399FF', '#66FF66'],
      },
    ],
  };

  return (
    <div style={{marginTop: "20px"}}>
      <Doughnut data={data} />
      <h2 style={{marginLeft: "60px", color: "#27374d"}}>Users by Role</h2>
    </div>
  );
};

export default UsersChart;
