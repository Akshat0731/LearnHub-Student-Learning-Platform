import { useEffect } from "react";
import { useStylesheets } from "../hooks.js";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Layout for every page. nav = site navbar, footer = small footer.
export default function Page({ title, css, nav = false, footer = false, children }) {
  const files = [css, footer && "footer", nav && "navbar", "style", "app"].filter(Boolean);
  const ready = useStylesheets(files);

  useEffect(() => {
    document.title = title ? `${title} | LearnHub` : "LearnHub - Online Learning Platform";
  }, [title]);

  return (
    <div style={{ visibility: ready ? "visible" : "hidden" }}>
      {nav && <Navbar />}
      {children}
      {footer && <Footer />}
    </div>
  );
}

// shown while data is loading, or when it could not be loaded
export function Status({ error }) {
  return <p className="status">{error ? error.message : "Loading..."}</p>;
}
