import { Link, useNavigate } from "react-router-dom";
import Page from "../components/Page.jsx";
import { api, formValues } from "../api.js";
import { useApp } from "../context.jsx";

const fields = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
  { name: "password", label: "Password (at least 6 characters)", type: "password", placeholder: "Enter password", minLength: 6 },
  { name: "confirm_password", label: "Confirm Password", type: "password", placeholder: "Confirm password" },
];

export default function Register() {
  const { flash } = useApp();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await api("/auth/register", { method: "POST", body: formValues(e.target) });
      flash("Registration successful. Please log in.");
      navigate("/login");
    } catch (error) {
      flash(error.message, "error");
    }
  }

  return (
    <Page title="Register" css="auth">
      <div className="form-container">
        <h2>Register</h2>
        <form onSubmit={submit}>
          {fields.map(({ label, ...field }) => (
            <div className="form-group" key={field.name}>
              <label htmlFor={field.name}>{label}</label>
              <input id={field.name} {...field} required />
            </div>
          ))}
          <button type="submit" className="btn">Register</button>
          <div className="toggle-link">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </form>
      </div>
    </Page>
  );
}
