import "./ProfileMenu.css";

export default function AdminProfileMenu({ onSwitchView, onLogout }) {
  return (
    <div className="menu-dropdown">
      <div className="menu-arrow" />

      <div className="menu-card">
        <button
          type="button"
          className="menu-item menu-item-primary"
          onClick={onSwitchView}
        >
          Switch to User view
        </button>

        <div className="menu-divider" />

        <button
          type="button"
          className="menu-item menu-item-danger"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
