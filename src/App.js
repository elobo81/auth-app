import React, { useState, useEffect } from 'react';
import './App.css';
import Signup from './components/Signup';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleSignup = (userData) => {
    // Get existing users or initialize empty array
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    const userExists = existingUsers.find(user => user.email === userData.email);
    if (userExists) {
      alert('User already exists with this email!');
      return;
    }

    // Add new user
    existingUsers.push(userData);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    // Auto-login after signup
    setCurrentUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    alert('Signup successful!');
  };

  const handleLogin = (loginData) => {
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    
    const user = existingUsers.find(
      user => user.email === loginData.email && user.password === loginData.password
    );

    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      alert('Login successful!');
    } else {
      alert('Invalid email or password!');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
  };

  if (currentUser) {
    return <Dashboard user={currentUser} onLogout={handleLogout} />;
  }

  return (
    <div className="App">
      <div className="auth-container">
        <h1>{isLogin ? 'Login AGRO IA' : 'Sign Up AGRO IA'}</h1>
        
        {isLogin ? (
          <Login onLogin={handleLogin} />
        ) : (
          <Signup onSignup={handleSignup} />
        )}
        
        <button className="switch-mode" onClick={switchMode}>
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}

export default App;