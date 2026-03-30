import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import "../../GuestPages/FilterBar/FilterBar.css";

export default function AdminReportsFilterBar({ onChange }) {
  const [showDate, setShowDate] = useState(false);
  const [showType, setShowType] = useState(false);
  const [showStatus, setShowStatus] = useState(false);

  const [dateSort, setDateSort] = useState("newest");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const anyOpen = showDate || showType || showStatus;

  const closeAll = () => {
    setShowDate(false);
    setShowType(false);
    setShowStatus(false);
  };

  const emit = (next = {}) => {
    const payload = {
      dateSort,
      typeFilter,
      statusFilter,
      ...next,
    };
    onChange?.(payload);
  };

  const TYPE_OPTIONS = [
    { key: "all", label: "All types" },
    { key: "Other", label: "Other" },
    { key: "Security Issues", label: "Security Issues" },
    { key: "Misbehavior", label: "Misbehavior" },
    { key: "Facilities Issue", label: "Facilities Issue" },
    {
      key: "Hygiene/Cleanliness Issues",
      label: "Hygiene/Cleanliness Issues",
    },
  ];

  const STATUS_OPTIONS = [
    { key: "all", label: "All status" },
    { key: "Pending", label: "Pending" },
    { key: "In Progress", label: "In Progress" },
    { key: "Resolved", label: "Resolved" },
  ];

  const dateLabel =
    dateSort === "newest" ? "Date Issued (Newest)" : "Date Issued (Oldest)";

  const typeLabel =
    TYPE_OPTIONS.find((t) => t.key === typeFilter)?.label || "Type";

  const statusLabel =
    STATUS_OPTIONS.find((s) => s.key === statusFilter)?.label || "Status";

  return (
    <section className="filters-section">
      {anyOpen && <div className="filters-overlay" onClick={closeAll} />}

      <div className="filters-inner">
        <div className="filters-left">
          {/* DATE PILL */}
          <div className="filter-pill-wrapper">
            <button
              type="button"
              className={`filter-pill ${showDate ? "filter-pill--active" : ""}`}
              onClick={() => {
                setShowDate((p) => !p);
                setShowType(false);
                setShowStatus(false);
              }}
            >
              <span className="filter-pill-text">{dateLabel}</span>
              <FaChevronDown className="filter-pill-icon" />
            </button>

            {showDate && (
              <div className="filter-popover filter-popover--sort">
                <div className="filter-popover-header">
                  <span className="filter-popover-title">Date issued</span>
                  <span className="filter-popover-subtitle">
                    Choose how reports are ordered
                  </span>
                </div>

                <div className="filter-place-options">
                  <button
                    type="button"
                    className={`place-chip ${
                      dateSort === "newest" ? "place-chip--active" : ""
                    }`}
                    onClick={() => setDateSort("newest")}
                  >
                    Newest first
                  </button>
                  <button
                    type="button"
                    className={`place-chip ${
                      dateSort === "oldest" ? "place-chip--active" : ""
                    }`}
                    onClick={() => setDateSort("oldest")}
                  >
                    Oldest first
                  </button>
                </div>

                <div className="filter-popover-footer">
                  <button
                    type="button"
                    className="filter-primary-button"
                    onClick={() => {
                      emit({ dateSort });
                      closeAll();
                    }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* TYPE PILL */}
          <div className="filter-pill-wrapper">
            <button
              type="button"
              className={`filter-pill ${showType ? "filter-pill--active" : ""}`}
              onClick={() => {
                setShowType((p) => !p);
                setShowDate(false);
                setShowStatus(false);
              }}
            >
              <span className="filter-pill-text">{typeLabel}</span>
              <FaChevronDown className="filter-pill-icon" />
            </button>

            {showType && (
              <div className="filter-popover filter-popover--place">
                <div className="filter-popover-header">
                  <span className="filter-popover-title">Issue type</span>
                  <span className="filter-popover-subtitle">
                    Filter by report category
                  </span>
                </div>

                <div className="filter-place-options">
                  {TYPE_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      className={`place-chip ${
                        typeFilter === opt.key ? "place-chip--active" : ""
                      }`}
                      onClick={() => setTypeFilter(opt.key)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="filter-popover-footer">
                  <button
                    type="button"
                    className="filter-link-button"
                    onClick={() => {
                      setTypeFilter("all");
                      emit({ typeFilter: "all" });
                    }}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    className="filter-primary-button"
                    onClick={() => {
                      emit({ typeFilter });
                      closeAll();
                    }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* STATUS PILL */}
          <div className="filter-pill-wrapper">
            <button
              type="button"
              className={`filter-pill ${
                showStatus ? "filter-pill--active" : ""
              }`}
              onClick={() => {
                setShowStatus((p) => !p);
                setShowDate(false);
                setShowType(false);
              }}
            >
              <span className="filter-pill-text">{statusLabel}</span>
              <FaChevronDown className="filter-pill-icon" />
            </button>

            {showStatus && (
              <div className="filter-popover filter-popover--place">
                <div className="filter-popover-header">
                  <span className="filter-popover-title">Status</span>
                  <span className="filter-popover-subtitle">
                    Filter by report status
                  </span>
                </div>

                <div className="filter-place-options">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      className={`place-chip ${
                        statusFilter === opt.key ? "place-chip--active" : ""
                      }`}
                      onClick={() => setStatusFilter(opt.key)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="filter-popover-footer">
                  <button
                    type="button"
                    className="filter-link-button"
                    onClick={() => {
                      setStatusFilter("all");
                      emit({ statusFilter: "all" });
                    }}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    className="filter-primary-button"
                    onClick={() => {
                      emit({ statusFilter });
                      closeAll();
                    }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="filters-right" />
      </div>
    </section>
  );
}
