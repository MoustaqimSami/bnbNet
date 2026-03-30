import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import "./ReportModal.css";

export default function ReportModal({ onClose, reportedId, type }) {
  const [issue, setIssue] = useState("");
  const [details, setDetails] = useState("");
  const API_BASE = import.meta.env.VITE_API_BASE;

  const mapIssue = (value) => {
    const mapping = {
      inaccurate: "Misbehavior",
      safety: "Security Issues",
      fraud: "Hygiene/Cleanliness Issues",
      spam: "Facilities Issue",
      other: "Other",
    };
    return mapping[value] || "Other";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      reported_id: reportedId,
      type, // either host or guest
      category: mapIssue(issue),
      reportText: details,
    };

    try {
      const res = await fetch(`${API_BASE}/api/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to submit report");
        return;
      }

      onClose();
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("An error occurred while submitting your report.");
    }
  };

  return (
    <div className="report-modal">
      <div className="report-modal-backdrop" onClick={onClose} />

      <div className="report-modal-card">
        {/* HEADER */}
        <div className="report-modal-header">
          <h2>What went wrong?</h2>
          <button className="report-close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Select */}
          <div className="report-field">
            <label className="report-label">Select an issue</label>

            <div className="report-select-wrapper">
              <select
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                className="report-select styled-dropdown"
                required
              >
                <option value="" disabled>
                  What’s the issue?
                </option>
                <option value="inaccurate">Inaccurate information</option>
                <option value="safety">Security Issues</option>
                <option value="fraud">Hygiene/Cleanliness Issues</option>
                <option value="spam">Facilities Issue</option>
                <option value="other">Other</option>
              </select>

              <FaChevronDown className="report-select-arrow" />
            </div>
          </div>

          {/* Details */}
          <div className="report-field">
            <label className="report-label">Tell us what happened</label>

            <div className="report-textarea-wrapper">
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell us more"
                className="report-textarea"
                rows={6}
                required
              />
            </div>
          </div>

          {/* FOOTER */}
          <div className="report-footer">
            <button
              type="button"
              className="report-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="report-btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
