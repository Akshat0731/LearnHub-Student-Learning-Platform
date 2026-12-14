import AdminPage from "./AdminPage.jsx";
import { Status } from "../../components/Page.jsx";
import { api } from "../../api.js";
import { useApp } from "../../context.jsx";
import { useData } from "../../hooks.js";

export default function Users() {
  const { flash } = useApp();
  const { data, error, reload } = useData("/admin/users");

  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await api(`/admin/users/${id}`, { method: "DELETE" });
      flash(res.message);
      reload();
    } catch (err) {
      flash(err.message, "error");
    }
  }

  return (
    <AdminPage heading="All Users" title="View Users" css="admin-table">
      <div className="container">
        <h2>Registered Users</h2>
        {!data ? (
          <Status error={error} />
        ) : (
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
            <tbody>
              {data.data.map((u) => (
                <tr key={u.user_id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td><button className="delete" onClick={() => remove(u.user_id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminPage>
  );
}
