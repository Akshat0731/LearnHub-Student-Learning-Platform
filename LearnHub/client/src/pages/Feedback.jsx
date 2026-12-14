import { useNavigate, useParams } from "react-router-dom";
import Page from "../components/Page.jsx";
import { api, formValues } from "../api.js";
import { useApp } from "../context.jsx";

export default function Feedback() {
  const { id } = useParams();
  const { flash } = useApp();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await api("/feedback", { method: "POST", body: { ...formValues(e.target), course_id: id } });
      flash("Thank you! Your feedback has been submitted.");
      navigate(`/courses/${id}`);
    } catch (error) {
      flash(error.message, "error");
    }
  }

  return (
    <Page title="Course Feedback" css="feedback" nav footer>
      <div className="container">
        <h2>Submit Your Feedback</h2>
        <form onSubmit={submit}>
          <label htmlFor="rating">Rating (1 to 5)</label>
          <input type="number" id="rating" name="rating" min="1" max="5" required />
          <label htmlFor="feedback">Feedback</label>
          <textarea id="feedback" name="feedback" rows="5" placeholder="Write your feedback..." required />
          <button type="submit">Submit Feedback</button>
        </form>
      </div>
    </Page>
  );
}
