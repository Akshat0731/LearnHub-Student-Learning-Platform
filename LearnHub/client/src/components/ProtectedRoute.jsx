import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useApp } from "../context.jsx";

export default function ProtectedRoute({ admin = false, children }) {
  const { user, flash } = useApp();
  const location = useLocation();
  const denied = user === null ? "You must be logged in first!" : admin && user && user.role !== "admin" ? "Access denied. Admins only." : null;

  useEffect(() => {
    if (denied) flash(denied, "error");
  }, [denied]);

  if (user === undefined) return null;
  if (user === null) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (denied) return <Navigate to="/" replace />;
  return children;
}
