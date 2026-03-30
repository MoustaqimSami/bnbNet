import { useEffect, useMemo, useState } from "react";
import FullPageSpinner from "../../components/FullPageSpinner.jsx";

import AdminUsersSearchBar from "../../components/AdminPages/SearchBar/AdminUsersSearchBar.jsx";
import AdminReportsFilterBar from "../../components/AdminPages/ReportsPage/AdminReportsFilterBar.jsx";
import AdminReportsTable from "../../components/AdminPages/ReportsPage/AdminReportsTable.jsx";
import AdminReportDetailsModal from "../../components/AdminPages/ReportsPage/AdminReportDetailsModal.jsx";

import "../../(guest)/Home/home.css";
import "../AdminBooking/AdminBookings.css";
import "./AdminReports.css";

const PAGE_SIZE = 10;

export default function AdminReports() {
  const API_BASE = import.meta.env.VITE_API_BASE;

  const [rawReports, setRawReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeReport, setActiveReport] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    dateSort: "newest",
    typeFilter: "all",
    statusFilter: "all",
  });

  const [page, setPage] = useState(1);

  // ------------------------ FETCH REPORTS ------------------------
  useEffect(() => {
    async function fetchReports() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_BASE}/api/reports/admin`, {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch reports");

        const data = await res.json();
        const mapped = data.map((r) => ({
          ...r,
          guestName:
            (r.guestFirstName || "") +
            (r.guestLastName ? ` ${r.guestLastName}` : ""),
          hostName:
            (r.hostFirstName || "") +
            (r.hostLastName ? ` ${r.hostLastName}` : ""),
        }));

        setRawReports(mapped);
      } catch (err) {
        console.error("Error loading reports:", err);
        setError(err.message || "Something went wrong while loading reports.");
      } finally {
        setLoading(false);
      }
    }

    fetchReports();
  }, [API_BASE]);

  // ------------------------ FILTER + SEARCH + SORT ------------------------
  const filteredReports = useMemo(() => {
    let reports = [...rawReports];

    // type filter (by category)
    if (filters.typeFilter && filters.typeFilter !== "all") {
      reports = reports.filter(
        (r) =>
          (r.category || "").toLowerCase() === filters.typeFilter.toLowerCase()
      );
    }

    // status filter
    if (filters.statusFilter && filters.statusFilter !== "all") {
      const target = filters.statusFilter.toLowerCase();
      reports = reports.filter(
        (r) => (r.reportStatus || "Pending").toLowerCase() === target
      );
    }

    // search
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      reports = reports.filter((r) => {
        const combo = [
          r.ticketNo,
          r.reporter_id,
          r.reported_id,
          r.category,
          r.reportText,
          r.reportStatus,
        ]
          .map((v) => (v == null ? "" : String(v).toLowerCase()))
          .join(" ");

        return combo.includes(q);
      });
    }

    // sort by date
    reports.sort((a, b) => {
      const da = new Date(a.reportedOn || 0).getTime();
      const db = new Date(b.reportedOn || 0).getTime();
      if (filters.dateSort === "oldest") return da - db;
      return db - da; // newest
    });

    return reports;
  }, [rawReports, filters, searchQuery]);

  // ------------------------ PAGINATION ------------------------
  const totalPages = Math.max(1, Math.ceil(filteredReports.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const currentReports = filteredReports.slice(startIndex, endIndex);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  // ------------------------ ACTIONS ------------------------
  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const handleMoreInfo = (report) => {
    setActiveReport(report);
  };

  const updateStatus = async (ticketNo, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/api/reports/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ticketNo, reportStatus: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Failed to update status:", data);
        return;
      }

      setRawReports((prev) =>
        prev.map((r) =>
          r.ticketNo === ticketNo ? { ...r, reportStatus: newStatus } : r
        )
      );
    } catch (err) {
      console.error("Error updating report status:", err);
    }
  };

  const handleStartSolving = (report) => {
    updateStatus(report.ticketNo, "In Progress");
  };

  const handleMarkResolved = (report) => {
    updateStatus(report.ticketNo, "Resolved");
  };

  // ------------------------ RENDER ------------------------
  if (loading) return <FullPageSpinner />;
  if (error) {
    return (
      <div className="admin-bookings-page">
        <p style={{ paddingTop: "120px", textAlign: "center" }}>{error}</p>
      </div>
    );
  }

  return (
    <div className="body-container admin-bookings-page">
      <main className="home-container admin-bookings-main home--search-mode">
        {/* SEARCH BAR */}
        <section className="admin-bookings-searchbar-shell">
          <AdminUsersSearchBar
            label="Hosts"
            placeholder="Search For Active Hosts"
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={setSearchQuery}
          />
        </section>

        {/* FILTERS + TABLE */}
        <section className="admin-bookings-results-shell">
          <AdminReportsFilterBar onChange={handleFilterChange} />

          <AdminReportsTable
            reports={currentReports}
            onMoreInfo={handleMoreInfo}
            onStartSolving={handleStartSolving}
            onMarkResolved={handleMarkResolved}
          />

          {activeReport && (
            <AdminReportDetailsModal
              report={activeReport}
              onClose={() => setActiveReport(null)}
            />
          )}

          {filteredReports.length > PAGE_SIZE && (
            <div className="admin-search-pagination">
              <button
                className="admin-search-page-btn"
                disabled={currentPage === 1}
                onClick={handlePrev}
              >
                Prev
              </button>

              <span className="admin-search-page-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                className="admin-search-page-btn"
                disabled={currentPage === totalPages}
                onClick={handleNext}
              >
                Next
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
