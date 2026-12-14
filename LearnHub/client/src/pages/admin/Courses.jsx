import { useNavigate } from "react-router-dom";
import AdminPage from "./AdminPage.jsx";
import CourseImage from "../../components/CourseImage.jsx";
import { Status } from "../../components/Page.jsx";
import { api } from "../../api.js";
import { useApp } from "../../context.jsx";
import { useData } from "../../hooks.js";

export default function Courses() {
  const navigate = useNavigate();
  const { flash } = useApp();
  const { data, error, reload } = useData("/admin/courses");

  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      const res = await api(`/admin/courses/${id}`, { method: "DELETE" });
      flash(res.message);
      reload();
    } catch (err) {
      flash(err.message, "error");
    }
  }

  return (
    <AdminPage heading="All Courses" title="View Courses" css="admin-courses">
      <div className="container">
        <h2>Manage Courses</h2>
        {!data && <Status error={error} />}
        {data?.data.length === 0 && <p>No courses found. Please add courses.</p>}
        {data?.data.map((course) => (
          <div className="course-card" key={course.course_id}>
            <CourseImage src={course.image_url} alt={course.title} />
            <div className="course-info">
              <h4>{course.title}</h4>
              <p>{course.description.substring(0, 60)}...</p>
              <p>Category: {course.category}</p>
              <p className="meta">
                {course.youtube_playlist_id ? `Type: Playlist | ${course.video_count} Videos` : "Type: Single Video | 1 Video"}
              </p>
            </div>
            <div className="actions">
              <button className="edit" onClick={() => navigate(`/admin/courses/${course.course_id}/edit`)}>Edit</button>
              <button className="delete" onClick={() => remove(course.course_id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </AdminPage>
  );
}
