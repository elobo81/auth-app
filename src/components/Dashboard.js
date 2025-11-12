import React from 'react';

const Dashboard = ({ user, onLogout }) => {
  return (
    <div className="dashboard">
      <div className="dashboard-content">
        <h1>Welcome, {user.name}!</h1>
        <p>Email: {user.email}</p>
        <p>You have successfully logged in to your account.</p>
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;