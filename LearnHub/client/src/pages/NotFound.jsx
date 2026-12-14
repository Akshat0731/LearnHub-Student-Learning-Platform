import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";

export default function NotFound() {
  return (
    <Page title="Error" css="error">
      <div className="box">
        <h1>404</h1>
        <p>Page Not Found</p>
        <Link to="/">Back to Home</Link>
      </div>
    </Page>
  );
}
