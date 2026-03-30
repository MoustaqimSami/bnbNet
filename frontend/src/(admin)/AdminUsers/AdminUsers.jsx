// AdminUsers.jsx
import { useEffect, useMemo, useState } from "react";
import FullPageSpinner from "../../components/FullPageSpinner.jsx";

import AdminUsersSearchBar from "../../components/AdminPages/SearchBar/AdminUsersSearchBar.jsx";
import AdminUsersTable from "../../components/AdminPages/Users/AdminUsersTable.jsx";

import "../../(guest)/Home/home.css";
import "../AdminBooking/AdminBookings.css";
import "./AdminUsers.css";

const PAGE_SIZE = 20;

export default function AdminUsers() {
  const API_BASE = import.meta.env.VITE_API_BASE;

  const [rawUsers, setRawUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const [banUser, setBanUser] = useState(null);
  const [banSubmitting, setBanSubmitting] = useState(false);
  const [banError, setBanError] = useState("");
  const [banToastVisible, setBanToastVisible] = useState(false);

  /* ============================================================
     FETCH USERS (NOW INCLUDING avatar, username, preferred_name)
     ============================================================ */
  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_BASE}/api/users/admin/all`, {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch users");

        const data = await res.json();

        // Store all important user fields
        const mapped = data.map((u) => ({
          user_id: u.user_id,
          first_name: u.first_name,
          last_name: u.last_name,
          preferred_name: u.preferred_name,
          username: u.username,
          avatar: u.avatar,
          email: u.email,
          phone_number: u.phone_number,
          role: u.role,
          status: u.status,
          created_at: u.created_at,
        }));

        setRawUsers(mapped);

      } catch (err) {
        setError(err.message || "Something went wrong while loading users.");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [API_BASE]);

  /* ============================================================
     SEARCH
     ============================================================ */
  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rawUsers;

    return rawUsers.filter((u) => {
      const fullName =
        `${u.first_name ?? ""} ${u.last_name ?? ""}`.trim().toLowerCase();

      return (
        String(u.user_id).includes(q) ||
        (u.email ?? "").toLowerCase().includes(q) ||
        fullName.includes(q) ||
        (u.username ?? "").toLowerCase().includes(q)
      );
    });
  }, [rawUsers, searchQuery]);

  /* ============================================================
     ADMIN → USER MESSAGE (FIXED WITH AVATAR + PROPER NAME)
     ============================================================ */
  const handleMessage = async (user) => {
    try {
      const res = await fetch(`${API_BASE}/api/conversations/start`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.user_id }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Unable to start conversation");
        return;
      }

      const conversationID = String(data.conversationID);

      // Best possible name
      const displayName =`${user.first_name}`.trim() 

      const threadData = {
        id: conversationID,
        conversationID,
        name: displayName,
        avatar: user.avatar || null,
        messages: [],
      };

      window.__bnbnetThreadData = threadData;

      window.dispatchEvent(
        new CustomEvent("bnbnet:adminOpenConversation", {
          detail: {
            conversationID,
            threadData,
          },
        })
      );

    } catch (err) {
      console.error("Error starting conversation:", err);
    }
  };

  /* ============================================================
     PAGINATION
     ============================================================ */
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);

  if (loading) return <FullPageSpinner />;
  if (error) return <p className="error-text">{error}</p>;

  /* ============================================================
     RENDER
     ============================================================ */
  return (
    <div className="body-container admin-bookings-page">
      <main className="home-container admin-bookings-main home--search-mode">

        <section className="admin-bookings-searchbar-shell">
          <AdminUsersSearchBar
            label="Users"
            placeholder="Search for users"
            value={searchQuery}
            onChange={setSearchQuery}
          />
        </section>

        <section className="admin-bookings-results-shell">
          <AdminUsersTable
            users={currentUsers}
            onBan={setBanUser}
            onMessage={handleMessage}
          />

          {filteredUsers.length > PAGE_SIZE && (
            <div className="admin-search-pagination">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Prev
              </button>

              <span>Page {currentPage} of {totalPages}</span>

              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
                Next
              </button>
            </div>
          )}
        </section>

        {/* Ban modal preserved */}
        {banUser && (
          <div
            className="booking-modal-backdrop"
            onClick={() => setBanUser(null)}
          >
            <div
              className="booking-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="booking-modal-title">Ban this user?</h2>

              <p className="booking-modal-text">
                Ban {banUser.first_name} {banUser.last_name}?
              </p>

              {banError && <p className="booking-modal-error">{banError}</p>}

              <div className="booking-modal-actions">
                <button onClick={() => setBanUser(null)}>Cancel</button>
                <button onClick={() => {}}>Ban User</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
