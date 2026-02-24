import React from "react";

function Dashboard({ user, onLogout }) {
  console.log("Dashboard Re-rendered");

  return (
    <div>
      <h2>Welcome, {user.email}</h2>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;