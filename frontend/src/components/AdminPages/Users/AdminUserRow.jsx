import "../ListingCard/AdminListingCard.css";

export default function AdminUserRow({ user, onBan, onMessage }) {
  return (
    <tr>
      <td>{user.user_id}</td>
      <td>{user.first_name}</td>
      <td>{user.last_name}</td>
      <td>{user.email}</td>

      <td>
        <div className="admin-users-actions-cell">
          <button
            type="button"
            className="admin-card-btn admin-card-btn--delete"
            onClick={() => onBan(user)}
          >
            Ban
          </button>

          <button
            type="button"
            className="admin-card-btn admin-card-btn--message"
            onClick={() => onMessage(user)}
          >
            Message
          </button>
        </div>
      </td>
    </tr>
  );
}
