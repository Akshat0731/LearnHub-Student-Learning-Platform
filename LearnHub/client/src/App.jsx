import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Feedback from "./pages/Feedback.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import NotFound from "./pages/NotFound.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import AdminCourses from "./pages/admin/Courses.jsx";
import CourseForm from "./pages/admin/CourseForm.jsx";
import Users from "./pages/admin/Users.jsx";
import Contacts from "./pages/admin/Contacts.jsx";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const user = (page) => <ProtectedRoute>{page}</ProtectedRoute>;
  const admin = (page) => <ProtectedRoute admin>{page}</ProtectedRoute>;

  // the key gives every URL a fresh page component
  return (
    <Routes key={pathname}>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/courses/:id" element={<CourseDetail />} />
      <Route path="/courses/:id/feedback" element={user(<Feedback />)} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student/dashboard" element={user(<StudentDashboard />)} />
      <Route path="/admin/dashboard" element={admin(<Dashboard />)} />
      <Route path="/admin/courses" element={admin(<AdminCourses />)} />
      <Route path="/admin/courses/new" element={admin(<CourseForm />)} />
      <Route path="/admin/courses/:id/edit" element={admin(<CourseForm />)} />
      <Route path="/admin/users" element={admin(<Users />)} />
      <Route path="/admin/contacts" element={admin(<Contacts />)} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
