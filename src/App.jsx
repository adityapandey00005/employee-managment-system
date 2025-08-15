import React, { useContext, useEffect, useState } from 'react';
import Login from './components/Auth/login.jsx';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import { AuthContext } from './context/AuthProvider';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';

const App = () => {
  const [userData] = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedInUserData(userData.data || null);
    }
  }, []);

  const handleLogin = (email, password) => {
    // Admin login
    if (email === 'admin@example.com' && password === '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
      navigate('/admin');
    }
    // Employee login (from AuthContext)
    else if (userData && userData.length > 0) {
      const employee = userData.find(
        (e) => e.email === email && e.password === password
      );
      if (employee) {
        setUser('employee');
        setLoggedInUserData(employee);
        localStorage.setItem(
          'loggedInUser',
          JSON.stringify({ role: 'employee', data: employee })
        );
        navigate('/employee');
      } else {
        alert('Invalid Credentials');
      }
    } else {
      alert('Invalid Credentials');
    }
  };
//   // Handle logout logic
//   const handleLogout = () => {
//     setUser(null);
//     localStorage.removeItem("loggedInUser");  // Clear user data from localStorage
//     navigate("/");  // Redirect to login page
// };
  return (
    <Routes>
      <Route
        path="/"
        element={!user ? <Login handleLogin={handleLogin} /> : <Navigate to={`/${user}`} />}
      />
      <Route
        path="/admin"
        element={user === 'admin' ? <AdminDashboard changeUser={setUser} /> : <Navigate to="/" />}
      />
      <Route
        path="/employee"
        element={
          user === 'employee' ? (
            <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
};

export default App;
