import { Routes, Route } from "react-router-dom";

import Layout from "../components/Layout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import StudentDashboard from "../pages/StudentDashboard";
import TrainerDashboard from "../pages/TrainerDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import Courses from "../pages/Courses";
import Assignments from "../pages/Assignments";
import Jobs from "../pages/Jobs";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/trainer" element={<TrainerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/jobs" element={<Jobs />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;