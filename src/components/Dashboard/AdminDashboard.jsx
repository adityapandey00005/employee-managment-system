import React from 'react';
import Header from '../other/Header';
import CreateTask from '../other/CreateTask';
import AllTask from '../other/AllTask';

const AdminDashboard = (props) => {
  // You can use `props.changeUser` to reset user state on logout
  const handleLogout = () => {
    // Assuming you have a `handleLogout` function to reset the user state in the parent component
    props.changeUser(null); // Reset user state (in the parent component)
    localStorage.removeItem('loggedInUser'); // Clear the logged-in user from localStorage
    window.location.href = '/'; // Redirect to login page (or you can use `navigate()` if using React Router)
  };

  return (
    <div className="h-screen w-full flex flex-col p-7 bg-[#121212]">
      <Header changeUser={props.changeUser} onLogout={handleLogout} />

      {/* CreateTask takes 35% of the screen height */}
      <div className="flex-[0_0_35%] mb-5 overflow-auto">
        <CreateTask />
      </div>

      {/* AllTask takes the remaining 65% of the screen height */}
      <div className="flex-1 overflow-auto">
        <AllTask />
      </div>
    </div>
  );
};

export default AdminDashboard;
