import React from "react";
import "./ReportButton.css";
import { FaFlag } from "react-icons/fa";

export default function ReportButton({ onClick }) {
  return (
    <div className="report-wrapper">
      <button className="report-btn" onClick={onClick}>
        <FaFlag className="flag-icon" />
        <span>Report this listing</span>
      </button>
    </div>
  );
}
