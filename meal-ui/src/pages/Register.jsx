import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", { name, email, password, role });
      alert("Registered successfully. Please login.");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Registration failed");
    } finally {
    setLoading(false);
    }
  };

 return (
  <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Create Account</h2>
      <p className="subtitle">Register to manage your meals</p>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Employee">Employee</option>
          <option value="Manager">Manager</option>
        </select>

       <button type="submit" className="full" disabled={loading}>
  {loading ? "Registering..." : "Register"}
</button>
      </form>

      <p className="footer-text">
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  </div>
);
}

export default Register;