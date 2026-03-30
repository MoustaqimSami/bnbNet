import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./AdminListingsSearchBar.css";

export default function AdminUsersSearchBar({
  label = "Users",
  placeholder = "Search for users",
  value,
  onChange,
  onSubmit,
}) {
  const [localValue, setLocalValue] = useState(value || "");

  useEffect(() => {
    setLocalValue(value || "");
  }, [value]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(localValue.trim());
  };

  const handleChange = (e) => {
    const next = e.target.value;
    setLocalValue(next);
    onChange?.(next);
  };

  return (
    <form className="admin-searchbar-section" onSubmit={handleSubmit}>
      <div className="admin-searchbar-outer">
        <div className="admin-searchbar-inner">
          <div className="admin-searchbar-field">
            <span className="admin-searchbar-label">{label}</span>
            <input
              className="admin-searchbar-input"
              placeholder={placeholder}
              value={localValue}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="admin-searchbar-btn">
            <FaSearch className="admin-searchbar-icon" />
          </button>
        </div>
      </div>
    </form>
  );
}
