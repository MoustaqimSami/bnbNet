import AdminUserRow from "./AdminUserRow.jsx";

export default function AdminUsersTable({ users, onBan, onMessage }) {
  return (
    <div className="admin-users-table-shell">
      <table className="admin-users-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>First name</th>
            <th>Last name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ padding: "20px", textAlign: "center" }}>
                No users found
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <AdminUserRow
                key={user.user_id}
                user={user}
                onBan={onBan}
                onMessage={onMessage}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
