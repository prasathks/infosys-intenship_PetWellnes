import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const images = [
  "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
  "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
  "https://images.unsplash.com/photo-1517963879433-6ad2b056d712",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b"
];

function ForgotPassword() {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="background"
      style={{ backgroundImage: `url(${images[bgIndex]})` }}
    >
      <div className="card">
        <h2>Reset Password</h2>

        <input type="email" placeholder="Enter your email" />
        <button>Send Reset Link</button>

        <p>
          <Link to="/" style={{ color: "#00ffae" }}>
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
