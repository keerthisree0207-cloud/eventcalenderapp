import { BrowserRouter, Routes, Route } from "react-router-dom";

/* AUTH PAGES */
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";

/* MAIN PAGES */
import Dashboard from "./pages/Dashboard";
import CalendarView from "./pages/CalendarView"; // ⭐ API integrated here
import AddEvent from "./pages/AddEvent";
import MyEvents from "./pages/MyEvents";
import Admin from "./pages/Admin";

/* LAYOUT */
import Layout from "./components/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 AUTH ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* 📦 MAIN APP ROUTES */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* ⭐ THIS PAGE USES API */}
          <Route path="/calendar" element={<CalendarView />} />
          
          <Route path="/add" element={<AddEvent />} />
          <Route path="/events" element={<MyEvents />} />
          
          {/* 🧑‍💼 ADMIN */}
          <Route path="/admin" element={<Admin />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}