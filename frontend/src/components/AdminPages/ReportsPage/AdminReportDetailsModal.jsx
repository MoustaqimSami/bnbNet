import "../../ListingDetails/ReportModal.css";

export default function AdminReportDetailsModal({ report, onClose }) {
  if (!report) return null;

  const guestLabel = report.guestName || report.reporter_id;
  const hostLabel = report.hostName || report.reported_id;

  const guestInitial = String(guestLabel ?? "G")
    .charAt(0)
    .toUpperCase();
  const hostInitial = String(hostLabel ?? "H")
    .charAt(0)
    .toUpperCase();

  return (
    <div className="report-modal">
      <div className="report-modal-backdrop" onClick={onClose} />

      <div className="report-modal-card admin-report-card">
        {/* HEADER */}
        <div className="report-modal-header">
          <h2>Report ID: {report.ticketNo}</h2>
          <button className="report-close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="admin-report-details-body">
          {/* CATEGORY PILL */}
          <div className="admin-report-category-pill">
            {report.category || "Other"}
          </div>

          <div className="report-parties-row">
            <div className="report-party report-party--guest">
              <span className="report-party-label">Guest</span>
              <div className="report-party-main">
                <div className="report-avatar-circle">
                  {report.guestAvatarUrl ? (
                    <img src={report.guestAvatarUrl} alt={report.guestName} />
                  ) : (
                    <span>{guestInitial}</span>
                  )}
                </div>
                <span className="report-party-name">{guestLabel}</span>
              </div>
            </div>

            <div className="report-party report-party--host">
              <span className="report-party-label">Host</span>
              <div className="report-party-main">
                <span className="report-party-name">{hostLabel}</span>
                <div className="report-avatar-circle">
                  {report.hostAvatarUrl ? (
                    <img src={report.hostAvatarUrl} alt={report.hostName} />
                  ) : (
                    <span>{hostInitial}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* WHAT HAPPENED */}
          <div className="admin-report-text-section">
            <span className="admin-report-text-label">What happened</span>
            <div className="admin-report-textbox">
              {report.reportText || "No details provided."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
