import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { pathname } = useLocation();
  const { isAdmin, logout } = useAuth();

  const linkClass = (path) =>
    `px-4 py-2 rounded-md font-semibold ${
      pathname === path
        ? "bg-white text-blue-800 shadow-md"
        : "text-white hover:bg-blue-500"
    }`;

  return (
    <nav className="bg-blue-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <img
            src="https://media.licdn.com/dms/image/v2/C560BAQG0Q-dke8Fx_w/company-logo_200_200/company-logo_200_200/0/1640587450963/walchand_logo?e=2147483647&v=beta&t=DJMnbHPxGd_BBilKjJEkEqtu_4aGEwyivkUhO6xvMv4"
            alt="WCE Logo"
            className="h-10 w-10 rounded-full"
          />
          <h1 className="text-2xl font-bold text-white">WCE Exam Portal</h1>
        </div>

        <div className="flex gap-3">
          <Link to="/" className={linkClass("/")}>Dashboard</Link>
          <Link to="/schedules" className={linkClass("/schedules")}>Schedules</Link>

          {!isAdmin ? (
            <Link to="/login" className={linkClass("/login")}>Admin Login</Link>
          ) : (
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 text-white rounded hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
