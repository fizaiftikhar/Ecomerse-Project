import { useState } from "react";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>{isSignup ? "Create Account" : "Welcome Back"}</h1>

          <p>
            {isSignup
              ? "Create an account to continue shopping."
              : "Login to access your account."}
          </p>
        </div>

        {isSignup && (
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
            />
          </div>
        )}

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <button className="auth-btn" onClick={onLogin}>
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <div className="switch-auth">
          <p>
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? " Login" : " Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Auth;