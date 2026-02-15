import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ProfileSetup from "./pages/ProfileSetup";
import UserDashboard from "./pages/UserDashboard";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageVets from "./pages/admin/ManageVets";
import ManageAppointments from "./pages/admin/ManageAppointments";
import ManageProducts from "./pages/admin/ManageProducts";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* ---------- Public Routes ---------- */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* ---------- Protected Profile ---------- */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfileSetup />
            </PrivateRoute>
          }
        />

        {/* ---------- User Dashboard ---------- */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <UserDashboard />
            </PrivateRoute>
          }
        />

        {/* ---------- Admin Dashboard ---------- */}
        <Route
          path="/admin"
          element={
            <PrivateRoute requiredRole="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        {/* ---------- Admin Management Pages ---------- */}
        <Route
          path="/admin/users"
          element={
            <PrivateRoute requiredRole="admin">
              <ManageUsers />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/vets"
          element={
            <PrivateRoute requiredRole="admin">
              <ManageVets />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/appointments"
          element={
            <PrivateRoute requiredRole="admin">
              <ManageAppointments />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <PrivateRoute requiredRole="admin">
              <ManageProducts />
            </PrivateRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
