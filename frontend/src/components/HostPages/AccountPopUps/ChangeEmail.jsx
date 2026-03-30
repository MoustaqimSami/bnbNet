import { useEffect, useState } from "react";

const ChangeEmailPopUp = ({ turnOffFunc, saveFunc }) => {
  const [newEmail, setNewEmail] = useState("");
  const [newEmailConfirm, setNewEmailConfirm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleSave = () => {
    if (!newEmail || !newEmailConfirm) {
      setErrorMessage("Please fill in both email fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(newEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (newEmail !== newEmailConfirm) {
      setErrorMessage("Emails do not match.");
      return;
    }
    
    saveFunc(newEmail);
  };

  return (
    <div className="modal show" tabIndex={-1} style={{ display: "block", backgroundColor:"rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title">Change Email Address</h5>
            <button type="button" className="btn-close" onClick={turnOffFunc}></button>
          </div>

          {/* Body */}
          <div className="modal-body">
            {errorMessage && (
              <p className="text-danger mb-2">{errorMessage}</p>
            )}

            <p>Please enter your new email address below:</p>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="New email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />

            <input
              type="email"
              className="form-control"
              placeholder="Confirm new email"
              value={newEmailConfirm}
              onChange={(e) => setNewEmailConfirm(e.target.value)}
            />
          </div>

          {/* Footer */}
          <div className="modal-footer justify-content-center">
            <button type="button" className="btn btn-secondary" onClick={turnOffFunc}>
              Cancel
            </button>

            <button type="button" className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ChangeEmailPopUp;
