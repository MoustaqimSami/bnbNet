import AdminReportRow from "./AdminReportRow.jsx";

export default function AdminReportsTable({
  reports,
  onMoreInfo,
  onStartSolving,
  onMarkResolved,
}) {
  return (
    <div className="admin-reports-table-shell">
      <table className="admin-reports-table">
        <thead>
          <tr>
            <th>Report ID</th>
            <th>Date Issued</th>
            <th>Issue Type</th>
            <th>User</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {reports.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ padding: "20px", textAlign: "center" }}>
                No reports found
              </td>
            </tr>
          ) : (
            reports.map((r) => (
              <AdminReportRow
                key={r.ticketNo}
                report={r}
                onMoreInfo={onMoreInfo}
                onStartSolving={onStartSolving}
                onMarkResolved={onMarkResolved}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
