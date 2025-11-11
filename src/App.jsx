import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Schedules from "./pages/Schedules.jsx";
import Login from "./pages/Login.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800">
      {/* Header Section */}
      <header className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-white shadow-md">
        {/* Left side - logo and title */}
        <div className="flex items-center space-x-3">
         
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-700">
            Walchand College of Engineering Sangli
          </h1>
        </div>

        {/* Navigation bar */}
        <nav className="mt-3 sm:mt-0 space-x-4 font-semibold text-gray-600">
          <Navbar />
        </nav>
      </header>

      {/* Main Page Content */}
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/schedules" element={<Schedules />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-blue-700 text-white text-center py-3 mt-8 shadow-inner">
        <p className="text-sm">
          © {new Date().getFullYear()} Walchand College of Engineering, Sangli — Exam Management Portal
        </p>
      </footer>
    </div>
  );
}
