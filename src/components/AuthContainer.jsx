import React, { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import "./Auth.css";

function AuthContainer({ onLogin, onRegister }) {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className="auth-container">
      <h2>{isSignIn ? "Sign In" : "Sign Up"}</h2>

      {isSignIn ? (
        <SignIn onLogin={onLogin} />
      ) : (
        <SignUp onRegister={onRegister} />
      )}

      <p>
        {isSignIn ? "Don't have an account?" : "Already have an account?"}
        <button onClick={() => setIsSignIn(!isSignIn)}>
          {isSignIn ? " Sign Up" : " Sign In"}
        </button>
      </p>
    </div>
  );
}

export default AuthContainer;