import { useEffect, useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "./api.js";
import { useApp } from "./context.jsx";

// Each page has its own CSS file and they reuse class names, so a page's CSS is only
// loaded while that page is open. Returns true once the files have arrived.
export function useStylesheets(files) {
  const key = files.join(",");
  const [loaded, setLoaded] = useState("");
  useLayoutEffect(() => {
    let pending = files.length;
    const links = files.map((name) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `/css/${name}.css`;
      link.onload = link.onerror = () => --pending === 0 && setLoaded(key);
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, [key]);
  return loaded === key;
}

// loads data from the API when a page opens; call reload() after changing something
export function useData(path) {
  const [state, setState] = useState({ path, data: null, error: null });
  const [version, setVersion] = useState(0);
  const { flash, refreshUser } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    if (!path) return;
    api(path)
      .then((data) => active && setState({ path, data, error: null }))
      .catch((error) => {
        if (!active) return;
        if (error.status === 401) {
          flash(error.message, "error");
          refreshUser().then(() => navigate("/login"));
        }
        setState({ path, data: null, error });
      });
    return () => { active = false; };
  }, [path, version]);

  const current = state.path === path ? state : { data: null, error: null };
  return { data: current.data, error: current.error, reload: () => setVersion((v) => v + 1) };
}
