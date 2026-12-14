import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useApp } from "../context.jsx";

export default function LogoutButton(props) {
  const { setUser, flash } = useApp();
  const navigate = useNavigate();

  async function logout() {
    try {
      await api("/auth/logout", { method: "POST" });
      navigate("/");
      setUser(null);
      flash("You logged out!!");
    } catch (error) {
      flash(error.message, "error");
    }
  }

  return <button type="button" {...props} onClick={logout}>Logout</button>;
}
