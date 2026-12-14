import { Link, useLocation, useNavigate } from "react-router-dom";
import Page from "../components/Page.jsx";
import { api, formValues } from "../api.js";
import { useApp } from "../context.jsx";

export default function Login() {
  const { refreshUser, flash } = useApp();
  const navigate = useNavigate();
  const { state } = useLocation();

  async function submit(e) {
    e.preventDefault();
    try {
      await api("/auth/login", { method: "POST", body: formValues(e.target) });
      const user = await refreshUser();
      if (!user) throw new Error("Login did not stick. Check that cookies are enabled.");
      flash(`Welcome back, ${user.name}!`);
      navigate(state?.from || (user.role === "admin" ? "/admin/dashboard" : "/student/dashboard"), { replace: true });
    } catch (error) {
      flash(error.message, "error");
    }
  }

  return (
    <Page title="Login" css="auth">
      <div className="form-container">
        <h2>Login</h2>
        <form onSubmit={submit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter password" required />
          </div>
          <button type="submit" className="btn">Login</button>
          <div className="toggle-link">
            Don't have an account? <Link to="/register">Register</Link>
          </div>
        </form>
      </div>
    </Page>
  );
}
