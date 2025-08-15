import React from 'react';

const Header = ({ user, onLogout, changeUser }) => {
  // Ensure user is available and set the username accordingly
  const username = user?.role === 'admin' ? 'Admin' : user?.firstName || 'User';

  // Logout function that will clear the user and reset the state
  const logOutUser = () => {
    localStorage.removeItem('loggedInUser');  // Clear the localStorage data

    // If onLogout is passed and is a function, call it to reset the state in parent
    if (typeof onLogout === 'function') {
      onLogout();
    } else if (typeof changeUser === 'function') {
      changeUser(null); // This will reset the user state in the parent component
    } else {
      // If neither onLogout nor changeUser exists, log a warning
      console.warn('Logout function not found');
    }
  };

  return (
    <header style={headerStyle}>
      <h1>
        Hello,{' '}
        <span style={{ color: '#3b82f6' }}>
          {username} 👋
        </span>
      </h1>
      <button onClick={logOutUser} style={buttonStyle}>
        Log Out
      </button>
    </header>
  );
};

// Header styling
const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '16px',
  backgroundColor: '#1f2937',
  color: 'white',
  borderRadius: '8px',
  marginBottom: '20px',
};

const buttonStyle = {
  backgroundColor: '#ef4444',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '5px',
  color: 'white',
  cursor: 'pointer',
  fontWeight: 'bold',
};

export default Header;
