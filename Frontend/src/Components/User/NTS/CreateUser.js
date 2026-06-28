import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from '../../Header/Header';
import Sidebar from '../../Sidebar/SidebarNTC';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [spid, setSpid] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password || !role || !spid) {
      setErrorMessage('Please fill in all fields');
      return;
    }

    const token = localStorage.getItem('token');
    const user = { email, password, role, SPID: spid };

    try {
      const response = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(user),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(errorData.message || 'Unknown error occurred');
      }

      // Handle successful registration
      setEmail('');
      setPassword('');
      setRole('');
      setSpid('');
      toast.success('Registration successful!');
      navigate('/dashboard/NTC'); // Navigate to the dashboard

    } catch (error) {
      console.error(error);
      setErrorMessage('Registration failed. Please try again.');
      toast.error(error.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div>
    <Header />
    <div style={{display: "flex", marginTop: "70px", marginLeft: "-580px"}}>
    <Sidebar />
    <form style={{marginLeft: "350px", 
                  marginTop: "25px", 
                  backgroundColor: "white", 
                  padding: "40px", 
                  borderRadius: "15px"}} 
    onSubmit={handleSubmit}>
      <h2 style={{textAlign: "center", marginLeft: "-10px"}}>Register User</h2>
      <br />
      {errorMessage && <p className="error">{errorMessage}</p>}
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="role">Role:</label>
        <input
          type="text"
          id="role"
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="spid">SPID:</label>
        <input
          type="text"
          id="spid"
          name="spid"
          value={spid}
          onChange={(e) => setSpid(e.target.value)}
        />
      </div>
      <button type="submit">Register</button>
    </form>
  </div>
  </div>
  );
}

export default Register;
