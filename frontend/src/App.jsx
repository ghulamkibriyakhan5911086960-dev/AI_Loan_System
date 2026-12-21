
import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";

const API_URL = "http://127.0.0.1:8000/api/v1/auth";

function App() {

  // Choose between login and registration
  const [isLogin, setIsLogin] = useState(true);

  // Check whether an access token already exists
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("access_token"))
  );

  // Store form information
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Store API feedback
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  // Handle login and registration
  async function handleSubmit(event) {

    event.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    const endpoint = isLogin ? "/login" : "/register";

    const requestData = isLogin
      ? {
          email,
          password
        }
      : {
          full_name: fullName,
          email,
          password
        };

    try {

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(requestData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Something went wrong."
        );
      }

      // Successful login
      if (isLogin) {

        localStorage.setItem(
          "access_token",
          data.access_token
        );

        // Show dashboard after successful login
        setIsAuthenticated(true);

      }

      // Successful registration
      else {

        setMessage("Account created successfully. Please log in.");

        setIsLogin(true);
        setFullName("");
        setPassword("");

      }

    } catch (err) {

      setError(err.message || "Unable to connect to the server.");

    } finally {

      setLoading(false);

    }
  }


  // Handle logout
  function handleLogout() {

    localStorage.removeItem("access_token");
    setIsAuthenticated(false);

    setIsLogin(true);
    setMessage("");
    setError("");
    setPassword("");

  }


  // Display dashboard when authenticated
  if (isAuthenticated) {

    return (
      <Dashboard onLogout={handleLogout} />
    );

  }


  // Display login and registration page
  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="brand">

          <div className="brand-icon">
            AI
          </div>

          <h1>Loan<span>AI</span></h1>

          <p>AI Loan Approval System</p>

        </div>


        <div className="auth-heading">

          <h2>
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          <p>
            {isLogin
              ? "Sign in to access your account."
              : "Register to get started with your account."}
          </p>

        </div>


        <div className="auth-switch">

          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(true);
              setMessage("");
              setError("");
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(false);
              setMessage("");
              setError("");
            }}
          >
            Register
          </button>

        </div>


        <form onSubmit={handleSubmit}>

          {!isLogin && (

            <div className="form-group">

              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                minLength={2}
                maxLength={100}
                required
              />

            </div>

          )}


          <div className="form-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

          </div>


          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={isLogin ? undefined : 8}
              maxLength={128}
              required
            />

          </div>


          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {message && (
            <div className="success-message">
              {message}
            </div>
          )}


          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >

            {loading
              ? "Please wait..."
              : isLogin
                ? "Sign In"
                : "Create Account"}

          </button>

        </form>


        <p className="switch-text">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
              setError("");
            }}
          >
            {isLogin ? "Register" : "Login"}
          </button>

        </p>


        <div className="auth-footer">
          AI Loan Approval System · Powered by Machine Learning
        </div>

      </div>

    </div>

  );

}

export default App;
