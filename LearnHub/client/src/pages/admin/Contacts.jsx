import AdminPage from "./AdminPage.jsx";
import { Status } from "../../components/Page.jsx";
import { useData } from "../../hooks.js";

export default function Contacts() {
  const { data, error } = useData("/admin/contacts");

  return (
    <AdminPage heading="All Contacts" title="View Contacts" css="admin-table">
      <div className="container">
        <h2>Contact Messages</h2>
        {!data ? (
          <Status error={error} />
        ) : (
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th></tr></thead>
            <tbody>
              {data.data.length === 0 && <tr><td colSpan="4">No contacts found</td></tr>}
              {data.data.map((c) => (
                <tr key={c.contact_id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.subject}</td>
                  <td>{c.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminPage>
  );
}
