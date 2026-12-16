
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try{
        const res = await api.post("/auth/login",{email, password});

     // Save the token and user info in the browser
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("name", res.data.name);
    localStorage.setItem("role", res.data.role);

    // Redirect based on role
if (res.data.role === "Manager") {
  navigate("/manager");
} else {
  navigate("/employee");
}
    }
    catch (err) {
    console.log(err);
    alert("Invalid email or password");
  }finally{
    setLoading(false);
  }
  };

  return (
  <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Meal Management</h2>
      <p className="subtitle">Login to continue</p>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

       <button type="submit" className="full" disabled={loading}>
  {loading ? "Logging in..." : "Login"}
</button>
      </form>

      <p className="footer-text">
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  </div>
);
}

export default Login;