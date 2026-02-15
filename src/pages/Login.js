import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackgroundLayout from "../components/BackgroundLayout";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "user" // default role
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    // ✅ TEMP authentication (Module 1)
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", formData.role);

    alert("Login Successful ✅");

    // ✅ Role-based navigation
    if (formData.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <BackgroundLayout>
      <h2>Pet Wellness Login</h2>

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      {/* Password */}
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />

      {/* Show Password */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "15px",
          color: "white"
        }}
      >
        <input
          type="checkbox"
          checked={showPassword}
          onChange={() => setShowPassword(!showPassword)}
          style={{ marginRight: "8px" }}
        />
        <label>Show Password</label>
      </div>

      {/* Role Selection */}
      <select
        name="role"
        value={formData.role}
        onChange={handleChange}
        style={{ marginBottom: "15px" }}
      >
        <option value="user">Pet Owner</option>
        <option value="admin">Admin</option>
      </select>

      {/* Login Button */}
      <button onClick={handleLogin}>Login</button>

      {/* Forgot Password */}
      <p style={{ marginTop: "10px" }}>
        <Link to="/forgot" style={{ color: "#00ffae" }}>
          Forgot Password?
        </Link>
      </p>

      {/* Register */}
      <p style={{ marginTop: "15px" }}>
        Don't have an account?{" "}
        <Link to="/register" style={{ color: "#00ffae" }}>
          Sign Up
        </Link>
      </p>
    </BackgroundLayout>
  );
}

export default Login;
