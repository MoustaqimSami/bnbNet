import "../ListingCard/AdminListingCard.css";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toISOString().slice(0, 10);
}

function statusClass(status) {
  if (!status) return "report-status-pill report-status-pill--pending";
  const s = status.toLowerCase();
  if (s.includes("progress") || s.includes("process")) {
    return "report-status-pill report-status-pill--in-progress";
  }
  if (s.includes("resolved")) {
    return "report-status-pill report-status-pill--resolved";
  }
  if (s.includes("pending")) {
    return "report-status-pill report-status-pill--pending";
  }
  return "report-status-pill";
}

export default function AdminReportRow({
  report,
  onMoreInfo,
  onStartSolving,
  onMarkResolved,
}) {
  const status = (report.reportStatus || "Pending").toLowerCase();
  const isPending = status.includes("pending");
  const isInProgress =
    status.includes("progress") || status.includes("process");

  return (
    <tr>
      <td>{report.ticketNo}</td>
      <td>{formatDate(report.reportedOn)}</td>
      <td>{report.category}</td>
      <td>{report.guestName}</td>
      <td>
        <span className={statusClass(report.reportStatus)}>
          {report.reportStatus || "Pending"}
        </span>
      </td>
      <td>
        <div className="admin-report-actions-cell">
          <button
            type="button"
            className="admin-report-btn admin-report-btn--secondary"
            onClick={() => onMoreInfo(report)}
          >
            More Info
          </button>

          {isPending && (
            <button
              type="button"
              className="admin-report-btn admin-report-btn--start"
              onClick={() => onStartSolving(report)}
            >
              Start solving
            </button>
          )}

          {isInProgress && (
            <button
              type="button"
              className="admin-report-btn admin-report-btn--primary"
              onClick={() => onMarkResolved(report)}
            >
              Mark resolved
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
