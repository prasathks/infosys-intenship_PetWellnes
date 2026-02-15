import { useNavigate } from "react-router-dom";
import BackgroundLayout from "../../components/BackgroundLayout";

function AdminDashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <BackgroundLayout>
      <h2>{role?.toUpperCase()} DASHBOARD</h2>

      <button onClick={() => navigate("/admin/users")}>
        Manage Users
      </button>

      <button onClick={() => navigate("/admin/vets")}>
        Manage Vets
      </button>

      <button onClick={() => navigate("/admin/appointments")}>
        Manage Appointments
      </button>

      <button onClick={() => navigate("/admin/products")}>
        Manage Products
      </button>

      <button
        onClick={handleLogout}
        style={{ backgroundColor: "red", marginTop: "20px" }}
      >
        Logout
      </button>
    </BackgroundLayout>
  );
}

export default AdminDashboard;
