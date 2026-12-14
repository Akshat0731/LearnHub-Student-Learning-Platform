import { useNavigate } from "react-router-dom";
import Page from "../../components/Page.jsx";

export default function AdminPage({ heading, title, css, children }) {
  const navigate = useNavigate();
  return (
    <Page title={title} css={css}>
      <div className="navbar">
        <h2>{heading}</h2>
        <button onClick={() => navigate("/admin/dashboard")}>Back to Dashboard</button>
      </div>
      {children}
    </Page>
  );
}
