import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackgroundLayout from "../components/BackgroundLayout";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = () => {
    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    // ✅ Module 1: simulate successful registration
    alert("Registration successful ✅ Please login.");
    navigate("/Login");
  };

  return (
    <BackgroundLayout>
      <h2>Create Pet Wellness Account</h2>

      <input
        type="text"
        placeholder="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        placeholder="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />

      {/* Password */}
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        name="password"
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

      <button onClick={handleRegister}>Register</button>

      <p style={{ marginTop: "15px" }}>
        Already have an account?{" "}
        <Link to="/Login" style={{ color: "#00ffae" }}>
          Login
        </Link>
      </p>
    </BackgroundLayout>
  );
}

export default Register;
