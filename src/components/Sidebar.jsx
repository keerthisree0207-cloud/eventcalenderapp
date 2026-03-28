import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2 style={{ marginBottom: "20px" }}>Menu</h2>

      {/* Common Links */}
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/events">My Events</Link>
      <Link to="/add">Add Event</Link>
      <Link to="/calendar">Calendar</Link>

      {/* Admin Only */}
      {user?.role === "admin" && (
        <Link to="/admin" className="admin">
          Admin Panel
        </Link>
      )}

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "10px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}