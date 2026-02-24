import React, { useState } from "react";
import AuthContainer from "./components/AuthContainer";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ Store registered users (simulated database)
  const [users, setUsers] = useState([]);

  // ✅ Register User
  const handleRegister = (newUser) => {
    setUsers([...users, newUser]);
    alert("Registration Successful! Please Sign In.");
  };

  // ✅ Login User
  const handleLogin = (loginData, setError) => {
    const foundUser = users.find(
      (u) => u.email === loginData.email
    );

    if (!foundUser) {
      setError("User not found!");
      return;
    }

    if (foundUser.password !== loginData.password) {
      setError("Incorrect password!");
      return;
    }

    setUser(foundUser);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <div className="app">
      {isAuthenticated ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <AuthContainer
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}
    </div>
  );
}

export default App;