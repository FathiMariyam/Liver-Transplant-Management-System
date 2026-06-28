import React, { useState} from 'react';
import './Loginpage.css';
import Header from '../Header/Header';
import { FaUser, FaLock } from "react-icons/fa";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Loginpage = ({ userType }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const response = await axios.post('http://localhost:5000/api/login', { email, password });
      const { token, role, SPID } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('SPID', SPID);

      switch (role) {
        case 'admin':
            navigate('/dashboard/NTC');
            break;
        case 'transplant_coordinator':
            navigate('/dashboard/TC');
            break;
        case 'transplant_surgeon':
            navigate('/dashboard/TS');
            break;
        case 'recipient_center':
            navigate('/dashboard/RC');
            break;
        default:
            console.error('Unknown user role:', role);
            break;
    }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login Failed')
    }
  };

  return (
    <div className='page'>
    <div style={{marginTop: "0"}}><Header /></div>
    <div className='wrapper' style={{marginTop: "100px"}}>
      <form onSubmit={handleSubmit}>
        <h1> Login </h1>
        <div className='input-box'>
            <input type='email' value={email} placeholder='Email' onChange={(e) => setEmail(e.target.value)} required />
            <FaUser className='icon'/>
        </div>
        <div className='input-box'>
            <input type='password' value={password} placeholder='Password' onChange={(e) => setPassword(e.target.value)} required />
            <FaLock className='icon'/>
        </div>
        <div className='remember-forget'>
            <label><input type='checkbox' /> Remember me </label>
            <a href=''>Forgot Password?</a>       
        </div>

        <button type='submit'>Login</button>

        <div className = "register-link">
        <p> Don't have an account? <a href="">Register </a></p>
        </div>
      </form>
    </div>
    </div>
  );
};

export default Loginpage;
