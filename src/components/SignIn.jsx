import React, { useState, useEffect } from "react";

function SignIn({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setIsValid(email.includes("@") && password.length >= 6);
  }, [email, password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // clear old error
    onLogin({ email, password }, setError);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit" disabled={!isValid}>
        Login
      </button>
    </form>
  );
}

export default SignIn;