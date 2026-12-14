import { useNavigate } from "react-router-dom";
import Page, { Status } from "../../components/Page.jsx";
import LogoutButton from "../../components/LogoutButton.jsx";
import EnrollmentChart from "../../components/EnrollmentChart.jsx";
import { useData } from "../../hooks.js";

export default function Dashboard() {
  const navigate = useNavigate();
  const { data, error } = useData("/admin/stats");

  const links = [
    ["Add New Course", "/admin/courses/new"],
    ["View All Users", "/admin/users"],
    ["View All Courses", "/admin/courses"],
    ["Contacts", "/admin/contacts"],
  ];
  const cards = [
    ["Total Users", data?.totalUsers, "View Users", "/admin/users"],
    ["Total Courses", data?.totalCourses, "View Courses", "/admin/courses"],
    ["Active Enrollments", data?.activeEnrollments, "View Courses", "/admin/courses"],
  ];

  return (
    <Page title="Admin Dashboard" css="admin-dashboard">
      <div className="navbar">
        <h2>LearnHub Admin Dashboard</h2>
        <LogoutButton />
      </div>
      <div className="dashboard">
        <div className="sidebar">
          <h3>Admin Controls</h3>
          {links.map(([label, to]) => <button key={to} onClick={() => navigate(to)}>{label}</button>)}
        </div>
        <div className="main-content">
          <div className="card-grid">
            {cards.map(([label, value, action, to]) => (
              <div className="card" key={label}>
                <h4>{label}</h4>
                <p>{value ?? "-"}</p>
                <button onClick={() => navigate(to)}>{action}</button>
              </div>
            ))}
          </div>
          <div className="chart-container">
            <h4>Weekly Enrollment Trends</h4>
            {data ? <EnrollmentChart weekly={data.weekly} /> : <Status error={error} />}
          </div>
        </div>
      </div>
    </Page>
  );
}
