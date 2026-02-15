import { Navigate } from "react-router-dom";

function PrivateRoute({ children, requiredRole }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role = localStorage.getItem("role");

  // 🔒 Not logged in
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  // 🔐 Role-based protection
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default PrivateRoute;

