import { useEffect } from "react";
const DeletePopUp = ({turnOffFunc, deleteFunc}) => {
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

  return (
  <div className="modal show" tabIndex={-1} role="dialog" style={{display:"block"}}>
    <div className="modal-dialog" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Delete Account</h5>
          
        </div>
        <div className="modal-body">
          <p>Are you sure you want to delete your account? This action cannot be undone.</p>
        </div>
        <div className="modal-footer align-items-center justify-content-center">
          <button type="button" className="btn btn-secondary" onClick={turnOffFunc}>Cancel</button>
          <button type="button" className="btn btn-danger" onClick={deleteFunc}>Delete</button>
        </div>
      </div>
    </div>

  </div>
  );
};

export default DeletePopUp;