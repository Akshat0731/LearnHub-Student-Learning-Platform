import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminPage from "./AdminPage.jsx";
import CourseImage from "../../components/CourseImage.jsx";
import { Status } from "../../components/Page.jsx";
import { api } from "../../api.js";
import { useApp } from "../../context.jsx";
import { useData } from "../../hooks.js";

const CATEGORIES = ["Web Development", "Programming", "AI & ML", "Data Analytics", "Other"];

// used for both "Add New Course" and "Edit Course"
export default function CourseForm() {
  const { id } = useParams();
  const { flash } = useApp();
  const navigate = useNavigate();
  const { data, error } = useData(id ? `/courses/${id}` : null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const course = data?.course;

  useEffect(() => setPreview(course?.image_url || ""), [course]);

  function pickFile(e) {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      flash("The image must be smaller than 5 MB", "error");
      e.target.value = "";
      return setPreview(course?.image_url || "");
    }
    setPreview(file ? URL.createObjectURL(file) : course?.image_url || "");
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      // FormData so the picture file is sent too
      const res = await api(id ? `/admin/courses/${id}` : "/admin/courses", {
        method: id ? "PUT" : "POST",
        body: new FormData(e.target),
      });
      flash(res.message);
      navigate("/admin/courses");
    } catch (err) {
      flash(err.message, "error");
      setSaving(false);
    }
  }

  const categories = course && !CATEGORIES.includes(course.category) ? [...CATEGORIES, course.category] : CATEGORIES;

  return (
    <AdminPage
      heading={id ? "Edit Course" : "Add New Course"}
      title={id ? "Edit Course" : "Add New Course"}
      css={id ? "admin-edit-course" : "admin-add-course"}
    >
      <div className="container">
        <h2>{id ? "Edit Course Details" : "New Course Details"}</h2>
        {id && !course ? (
          <Status error={error} />
        ) : (
          <form onSubmit={submit}>
            <label htmlFor="title">Course Title</label>
            <input id="title" name="title" defaultValue={course?.title} placeholder="Enter course title" required />

            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" defaultValue={course?.description} placeholder="Enter course description" required />

            <label htmlFor="video">YouTube video link or ID (single video)</label>
            <input id="video" name="youtube_video_id" defaultValue={course?.youtube_video_id} placeholder="e.g. https://youtu.be/dQw4w9WgXcQ" />

            <label htmlFor="playlist">YouTube playlist link or ID (leave empty for a single video)</label>
            <input id="playlist" name="youtube_playlist_id" defaultValue={course?.youtube_playlist_id} placeholder="e.g. PLx0sYbCqOb8TBPRdmBHs5Iftvv9TPboYG" />

            <label htmlFor="count">Number of Videos (for playlists)</label>
            <input type="number" id="count" name="video_count" min="1" defaultValue={course?.video_count ?? 1} />

            <label htmlFor="image">Upload course image (JPG, PNG, WEBP or GIF, up to 5 MB)</label>
            <input type="file" id="image" name="image" accept="image/jpeg,image/png,image/webp,image/gif" onChange={pickFile} />

            <label htmlFor="imageUrl">...or paste an image link</label>
            <input
              id="imageUrl"
              name="image_url"
              defaultValue={course?.image_url}
              placeholder="https://..."
              onChange={(e) => setPreview(e.target.value)}
            />
            {preview && <CourseImage src={preview} alt="Preview" className="image-preview" />}

            <label htmlFor="category">Category</label>
            <select id="category" name="category" defaultValue={course?.category ?? ""} required>
              <option value="">-- Select category --</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>

            <button type="submit" className="submit-btn" disabled={saving}>
              {saving ? "Saving..." : id ? "Update Course" : "Add Course"}
            </button>
          </form>
        )}
      </div>
    </AdminPage>
  );
}
