// src/components/Admin/AdminNavbar.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PiUserCircleFill } from "react-icons/pi";

import "./Navbar.css";
import logo from "../../assets/logo.png";
import InboxDropdown from "../Inbox/InboxDropdown";
import ChatBox from "../Inbox/Chatbox";
import AdminProfileMenu from "../ProfileMenu/AdminProfileMenu";
import useConversations from "../../hooks/useConversations";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function AdminNavbar() {
  const navigate = useNavigate();
  const avatarRef = useRef(null);
  const inboxRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);

  const {
    threads,
    activeThreadId,
    chatMinimized,
    setChatMinimized,
    openThread,
    closeThread,
    sendMessage,
  } = useConversations(API_BASE, true);

  const activeThread = threads.find((t) => t.id === activeThreadId);
  const unreadCount = threads.filter((t) => t.status === "unread").length;

  // ------------------------------
  // Avatar + Inbox toggles
  // ------------------------------
  const onAvatarClick = () => {
    setMenuOpen((p) => !p);
    setInboxOpen(false);
  };

  const onInboxClick = () => {
    setInboxOpen((p) => !p);
    setMenuOpen(false);
  };

  // ------------------------------
  // Close menus on outside click
  // ------------------------------
  useEffect(() => {
    const handler = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
      if (inboxRef.current && !inboxRef.current.contains(e.target)) {
        setInboxOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ------------------------------
  // LISTEN FOR ADMIN → USER or HOST MESSAGE
  // ------------------------------
  useEffect(() => {
    const handler = (e) => {
      const { conversationID, threadData } = e.detail;

      // FIX: Normalize thread ID as STRING & apply temp thread
      window.__bnbnetThreadData = {
        ...threadData,
        id: String(conversationID),
        conversationID: String(conversationID),
      };

      openThread(String(conversationID));
      setChatMinimized(false);
    };

    window.addEventListener("bnbnet:adminOpenConversation", handler);
    return () =>
      window.removeEventListener("bnbnet:adminOpenConversation", handler);
  }, [openThread, setChatMinimized]);

  // ------------------------------
  // Logout
  // ------------------------------
  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/api/admin/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error("Admin logout failed:", err);
    }
    navigate("/admin/login", { replace: true });
  };

  return (
    <>
      <header className="app-navbar">
        <div className="nav-inner">
          <Link className="brand" to="/admin">
            <img src={logo} alt="bnbnet logo" className="logo-img" />
          </Link>

          <nav className="nav-right">
            <ul className="nav-links">
              <li><button className="nav-link-btn" onClick={() => navigate("/admin/dashboard")}>Dashboard</button></li>
              <li><button className="nav-link-btn" onClick={() => navigate("/admin/listings")}>Listings</button></li>
              <li><button className="nav-link-btn" onClick={() => navigate("/admin/users")}>Users</button></li>
              <li><button className="nav-link-btn" onClick={() => navigate("/admin/bookings")}>Bookings</button></li>
              <li><button className="nav-link-btn" onClick={() => navigate("/admin/reports")}>Reports</button></li>

              {/* *** INBOX (STYLE FULLY PRESERVED) *** */}
              <li className="inbox-item" ref={inboxRef}>
                <button className="nav-link-btn" onClick={onInboxClick}>
                  Inbox
                </button>

                {unreadCount > 0 && <span className="inbox-dot" />}

                {inboxOpen && (
                  <InboxDropdown
                    threads={threads}
                    onSelectThread={(id) => {
                      openThread(String(id));
                      setInboxOpen(false);
                      setChatMinimized(false);
                    }}
                  />
                )}
              </li>
            </ul>

            {/* *** AVATAR (STYLE PRESERVED) *** */}
            <div className="avatar-wrapper" ref={avatarRef}>
              <button className="avatar-btn" onClick={onAvatarClick}>
                <PiUserCircleFill className="avatar-icon" />
              </button>

              {menuOpen && (
                <AdminProfileMenu
                  onSwitchView={() => navigate("/")}
                  onLogout={handleLogout}
                />
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Chat Box */}
      {activeThread && (
        <ChatBox
          thread={activeThread}
          minimized={chatMinimized}
          onToggleMinimize={() => setChatMinimized((p) => !p)}
          onClose={closeThread}
          onSendMessage={(text, attachments) =>
            sendMessage(activeThreadId, text, attachments)
          }
        />
      )}
    </>
  );
}
