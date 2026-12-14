import { Link } from "react-router-dom";
import Page, { Status } from "../components/Page.jsx";
import CourseImage from "../components/CourseImage.jsx";
import { useData } from "../hooks.js";

export default function Courses() {
  const { data, error } = useData("/courses");

  return (
    <Page title="Courses" css="courses" nav>
      <section className="hero">
        <h2>Explore Our Popular Courses</h2>
        <p>Upgrade your skills with our expert-led online courses — Learn anytime, anywhere!</p>
      </section>

      <section className="courses">
        <h3>Our Featured Courses</h3>
        {!data ? (
          <Status error={error} />
        ) : (
          <div className="course-grid">
            {data.courses.length === 0 && <p>No courses found.</p>}
            {data.courses.map((course) => (
              <div className="course-card" key={course.course_id}>
                <CourseImage src={course.image_url} alt={course.title} />
                <div className="course-info">
                  <h4>{course.title}</h4>
                  <p>{course.description}</p>
                  <Link to={`/courses/${course.course_id}`} className="enroll-btn">View Details</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Page>
  );
}
