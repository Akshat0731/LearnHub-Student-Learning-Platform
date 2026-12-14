import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Page, { Status } from "../components/Page.jsx";
import CourseImage from "../components/CourseImage.jsx";
import VideoPlayer from "../components/VideoPlayer.jsx";
import { api } from "../api.js";
import { useApp } from "../context.jsx";
import { useData } from "../hooks.js";

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function CourseDetail() {
  const { id } = useParams();
  const { user, flash } = useApp();
  const navigate = useNavigate();
  const course = useData(`/courses/${id}`);
  const feedback = useData(`/feedback?course_id=${id}`);
  const enrollment = useData(user ? `/enrollments/${id}` : null);
  const [saved, setSaved] = useState(null); // newest progress returned while watching

  const info = course.data?.course;
  const enrolled = enrollment.data?.enrolled;
  const progress = saved ?? enrollment.data?.progress ?? 0;

  async function enroll() {
    if (!user) {
      flash("You must be logged in first!", "error");
      return navigate("/login", { state: { from: `/courses/${id}` } });
    }
    try {
      const res = await api("/enrollments", { method: "POST", body: { course_id: id } });
      flash(res.message);
      enrollment.reload();
    } catch (error) {
      flash(error.message, "error");
    }
  }

  async function onWatched(videoId, total) {
    try {
      const res = await api(`/enrollments/${id}/progress`, {
        method: "POST",
        body: { video_id: videoId, total_videos: total },
      });
      setSaved(res.progress);
    } catch (error) {
      flash(`Progress not saved: ${error.message}`, "error");
      return false;
    }
  }

  return (
    <Page title="Course Details" css="course-detail" nav footer>
      {!info ? (
        <Status error={course.error} />
      ) : (
        <div className="container">
          <h2>{info.title}</h2>
          <CourseImage src={info.image_url} alt={info.title} className="course-banner" />
          <p>{info.description}</p>
          {info.youtube_playlist_id && <p><strong>Total Videos:</strong> {info.video_count}</p>}

          {info.youtube_video_id || info.youtube_playlist_id ? (
            <VideoPlayer
              videoId={info.youtube_video_id}
              playlistId={info.youtube_playlist_id}
              onWatched={enrolled ? onWatched : undefined}
            />
          ) : (
            <p>No video content available.</p>
          )}

          {enrolled ? (
            <div className="my-progress">
              <div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }} /></div>
              <p><strong>{progress}% Completed</strong></p>
            </div>
          ) : (
            user && enrollment.data && <p>Enroll to track your progress.</p>
          )}

          <button type="button" className="btn" onClick={enroll} disabled={enrolled}>
            {enrolled ? "Enrolled ✓" : "Enroll Now"}
          </button>
          <Link to={`/courses/${id}/feedback`} className="btn">Feedback</Link>

          <div className="feedback-section">
            <h3>What Students Say</h3>
            {feedback.data?.feedbacks.length === 0 && <span>No feedback available yet.</span>}
            {feedback.data?.feedbacks.map((fb, i) => (
              <div className="feedback-card" key={i}>
                <strong>{fb.user_name}</strong> <small>({fb.rating} ★)</small>
                <h5>{fb.comment}</h5>
                <small>Posted on {formatDate(fb.submitted_at)}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </Page>
  );
}
