function Navbar() {
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={{
      position: "absolute",
      top: 0,
      width: "100%",
      padding: "10px",
      background: "rgba(0,0,0,0.7)",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <span>WellNest - {role?.toUpperCase()}</span>
      <button onClick={handleLogout} style={{ width: "100px", background: "red" }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;
