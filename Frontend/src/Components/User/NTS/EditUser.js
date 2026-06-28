import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from '../../Header/Header';
import Sidebar from '../../Sidebar/SidebarNTC';

function EditUser() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [spid, setSpid] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true); // To handle loading state
  const navigate = useNavigate();
  const { id } = useParams(); // Assuming `id` is the parameter name

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`http://localhost:5000/api-U/get/${id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: response.statusText }));
          throw new Error(errorData.message || 'Unknown error occurred');
        }

        const userData = await response.json();
        console.log('Fetched User Data:', userData); // Debug log

        // Ensure the fetched data is not undefined before setting state
        const userDataItem = userData[0];
        setEmail(userDataItem.email || '');
        setPassword(userDataItem.password || '');
        setRole(userDataItem.role || '');
        setSpid(userDataItem.SPID || '');
        setIsLoading(false); // Data fetched, stop loading
      } catch (error) {
        console.error('Fetch User Error:', error);
        setErrorMessage('Failed to load user data. Please try again.');
        if (error.message.includes('403')) {
          setErrorMessage('Access denied. Please check your permissions.');
        }
        setIsLoading(false); // Stop loading even on error
      }
    };

    fetchUser();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const updatedUser = { email, password, role, SPID: spid };

    try {
      const response = await fetch(`http://localhost:5000/api-U/put/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatedUser),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(errorData.message || 'Unknown error occurred');
      }

      // Handle successful update
      toast.success('User updated successfully!');
      navigate('/Users'); // Navigate to the dashboard
    } catch (error) {
      console.error(error);
      setErrorMessage('Update failed. Please try again.');
      toast.error(error.message || 'Update failed. Please try again.');
    }
  };

  if (isLoading) {
    return <div>Loading...</div>; // Add a loading state to indicate data fetching
  }

  return (
    <div>
      <Header />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <form
          style={{
            marginLeft: '350px',
            marginTop: '25px',
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '15px',
          }}
          onSubmit={handleSubmit}
        >
          <h2 style={{ textAlign: 'center', marginLeft: '-10px' }}>Edit User</h2>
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
          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  );
}

export default EditUser;
