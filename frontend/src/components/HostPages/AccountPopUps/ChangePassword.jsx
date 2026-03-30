import { useEffect, useState } from "react";

const ChangePasswordPopUp = ({ turnOffFunc, saveFunc, beforePassword }) => {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE;

  // Load Bootstrap dynamically
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    link.id = "bootstrap-host";
    document.head.appendChild(link);

    return () => {
      const existing = document.getElementById("bootstrap-host");
      if (existing) existing.remove();
    };
  }, []);

  const handleSave = async () => {
    setErrorMessage("");

    if (!oldPass || !newPass || !confirmPass) {
      setErrorMessage("Please fill in all password fields.");
      return;
    }

    if (newPass !== confirmPass) {
      setErrorMessage("New passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/api/users/change-password`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          currentPassword: oldPass,
          newPassword: newPass,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Error changing password");

      saveFunc(newPass); // update parent state
      turnOffFunc();
    } catch (err) {
      setErrorMessage(err.message);
      console.error("Change password error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal show"
      tabIndex={-1}
      role="dialog"
      style={{ display: "block" }}
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">

          <div className="modal-header">
            {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
            <h5 className="modal-title">Change Password</h5>
          </div>

          <div className="modal-body">
            <p>Please enter your current password and choose a new one.</p>

            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter current password"
                value={oldPass}
                onChange={(e) => setOldPass(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter new password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div>
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm new password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                disabled={submitting}
              />
            </div>
          </div>

          <div className="modal-footer justify-content-center">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={turnOffFunc}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSave}
              disabled={submitting}
            >
              {submitting ? "Saving..." : "Save"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPopUp;
