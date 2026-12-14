import { Link, useNavigate } from "react-router-dom";
import Page, { Status } from "../components/Page.jsx";
import LogoutButton from "../components/LogoutButton.jsx";
import { useApp } from "../context.jsx";
import { useData } from "../hooks.js";

export default function StudentDashboard() {
  const { user } = useApp();
  const navigate = useNavigate();
  const { data, error } = useData("/enrollments/me");

  const courses = data?.courses ?? [];
  const completed = courses.filter((c) => c.progress >= 100).length;
  const overall = courses.length ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length) : 0;

  return (
    <Page title="Student Dashboard" css="student-dashboard">
      <div className="navbar">
        <h2>LearnHub Student Dashboard</h2>
        <div>
          <button onClick={() => navigate("/courses")}>All Courses</button> <LogoutButton />
        </div>
      </div>

      <div className="dashboard">
        <div className="profile-card">
          <img src="/images/profile.jpg" alt="Profile" className="profile-img" />
          <div className="profile-info">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
          <div className="profile-stats">
            <div className="stat"><h4>{courses.length}</h4><p>Enrolled</p></div>
            <div className="stat"><h4>{completed}</h4><p>Completed</p></div>
            <div className="stat"><h4>{overall}%</h4><p>Progress</p></div>
          </div>
        </div>

        <div className="courses-section">
          <h3>Your Courses</h3>
          {!data ? (
            <Status error={error} />
          ) : (
            <div className="course-grid">
              {courses.length === 0 && (
                <p>You haven’t enrolled in any courses yet. <Link to="/courses">Browse Courses</Link></p>
              )}
              {courses.map((c) => (
                <div className="course-card" key={c.course_id}>
                  <h4>{c.title}</h4>
                  <p>{c.description}</p>
                  <div className="progress-track"><div className="progress-bar" style={{ width: `${c.progress}%` }} /></div>
                  <p><strong>{c.progress}% Completed</strong></p>
                  <button onClick={() => navigate(`/courses/${c.course_id}`)}>View Course</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}
