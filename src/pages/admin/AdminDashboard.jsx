import React from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, admin!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default AdminDashboard;
