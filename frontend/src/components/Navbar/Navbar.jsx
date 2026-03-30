import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { PiUserCircleFill } from "react-icons/pi";
import { FiSearch, FiHeart, FiUser } from "react-icons/fi";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

import "./Navbar.css";
import logo from "../../assets/logo.png";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import InboxDropdown from "../Inbox/InboxDropdown";
import ChatBox from "../Inbox/Chatbox";
import useAuth from "../../hooks/useAuth.js";

const API_BASE = import.meta.env.VITE_API_BASE;

const SUPPORT_THREAD = {
    id: "support",
    name: "bnbnet Support",
    time: "Just now",
    lastMessage: "Hi, how can we help?",
    status: "unread",
    messages: [
        {
            id: "support-1",
            side: "incoming",
            text: "Hi! This is your AI BnBNet support. We're still in development, but we'll be available soon!",
        },
    ],
};

export default function Navbar({ unreadCount = 0 }) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [chatMinimized, setChatMinimized] = useState(false);
  const [threads, setThreads] = useState([]);

  const { loading, user } = useAuth();
  const isLoggedIn = !!user;

  const lastY = useRef(window.scrollY);
  const avatarRef = useRef(null);
  const inboxRef = useRef(null);
  const chatRef = useRef(null);
  const bottomInboxButtonRef = useRef(null);

  const [isSmallScreen, setIsSmallScreen] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 1024 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navigate = useNavigate();
  const location = useLocation();

  // ===============================
  // Load conversations once logged in
  // ===============================
  useEffect(() => {
    if (!loading && isLoggedIn) loadConversations();
  }, [loading, isLoggedIn]);

  async function loadConversations() {
    try {
      const res = await fetch(`${API_BASE}/api/conversations`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) return;

      const backendThreads = (data.threads || []).map((t) => ({
        ...t,
        messages: [],
      }));

      setThreads([...backendThreads, SUPPORT_THREAD]);
    } catch (err) {
      console.error("Error loading threads:", err);
    }
  }

  // --------------------------------------------------------------------
  // Load Messages for a Thread
  // --------------------------------------------------------------------
  async function loadMessages(threadId) {
    if (threadId === "support") return;

    try {
      const res = await fetch(
        `${API_BASE}/api/conversations/${threadId}/messages`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await res.json();
      if (!res.ok) return;

      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, messages: data.messages || [] } : t
        )
      );
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  }

  // --------------------------------------------------------------------
  // Polling
  // --------------------------------------------------------------------
  useEffect(() => {
    if (!activeThreadId || activeThreadId === "support") return;

    const interval = setInterval(() => {
      loadMessages(activeThreadId);
    }, 2000);

    return () => clearInterval(interval);
  }, [activeThreadId]);

  // --------------------------------------------------------------------
  // FIXED: Send Message
  // --------------------------------------------------------------------
  async function handleSendMessage(threadId, text, attachments) {
    if (!text.trim()) return;

    const tempMsg = {
      id: "tmp-" + Date.now(),
      side: "outgoing",
      text,
      attachments: attachments?.map((f) => f.name) || [],
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, messages: [...t.messages, tempMsg], lastMessage: text }
          : t
      )
    );

    if (threadId === "support") return;

    try {
      const res = await fetch(
        `${API_BASE}/api/conversations/${threadId}/messages`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        }
      );

      const data = await res.json();
      if (!res.ok) return;

      const saved = data.message;

      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === tempMsg.id ? saved : m
                ),
                lastMessage: saved.text,
              }
            : t
        )
      );
    } catch (err) {
      console.error("Error sending message:", err);
    }
  }

  // --------------------------------------------------------------------
  // FIXED openThread — Uses threadData Instead of "Loading..."
  // --------------------------------------------------------------------
  const openThread = (id) => {
    setThreads((prev) => {
      const updated = [...prev];
      const existing = updated.find((t) => t.id === id);

      // Case 1: Thread already exists
      if (existing) {
        return updated.map((t) =>
          t.id === id ? { ...t, status: "read" } : t
        );
      }

      // Case 2: Thread metadata was passed from Contact Host event
      if (window.__bnbnetThreadData) {
        return [
          ...updated,
          {
            ...window.__bnbnetThreadData,
            id,
            conversationID: id,
            messages: [],
            status: "read",
          },
        ];
      }

      // Case 3: Fallback placeholder
      return [
        ...updated,
        { id, name: "Loading...", messages: [], status: "read" },
      ];
    });

  setActiveThreadId(id);
  setChatMinimized(false);
  setInboxOpen(false);

  setThreads((prevThreads) => {
    const thread = prevThreads.find((t) => t.id === id);
    if (thread && thread.messages.length === 0) {
      loadMessages(id);
    }
    return prevThreads;
  });
};


  // --------------------------------------------------------------------
  // Handle Contact Host Event
  // --------------------------------------------------------------------
  useEffect(() => {
    const handler = (e) => {
      const { conversationID, threadData } = e.detail;

      // Store threadData globally so openThread() can use it
      window.__bnbnetThreadData = threadData;

      openThread(String(conversationID));
    };

    window.addEventListener("bnbnet:openConversation", handler);
    return () => window.removeEventListener("bnbnet:openConversation", handler);
  }, []);

  // ===============================
  // Listen for "Contact Support" from profile menu
  // ===============================
  useEffect(() => {
    const handleContactSupport = () => {
      setMenuOpen(false);
      setInboxOpen(false);

      setThreads((prev) => {
        const exists = prev.some((t) => t.id === SUPPORT_THREAD.id);
        return exists ? prev : [...prev, SUPPORT_THREAD];
      });

      setActiveThreadId(SUPPORT_THREAD.id);
      setChatMinimized(false);
    };

    window.addEventListener("bnbnet:contactSupport", handleContactSupport);
    return () =>
      window.removeEventListener("bnbnet:contactSupport", handleContactSupport);
  }, []);

  // --------------------------------------------------------------------
  // Navbar Hide on Scroll
  // --------------------------------------------------------------------
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) > 6)
        setHidden(y > lastY.current && y > 80);
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // --------------------------------------------------------------------
  // Click Outside
  // --------------------------------------------------------------------
  useEffect(() => {
    const handler = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setMenuOpen(false);
      }

      if (inboxRef.current && !inboxRef.current.contains(e.target)) {
        if (
          bottomInboxButtonRef.current &&
          bottomInboxButtonRef.current.contains(e.target)
        ) {
          // do nothing here
        } else {
          setInboxOpen(false);
        }
      }

      if (chatRef.current && !chatRef.current.contains(e.target)) {
        if (activeThreadId) setActiveThreadId(null);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [activeThreadId]);

  const activeThread = threads.find((t) => t.id === activeThreadId) || null;

  // ===============================
  // Helpers for bottom-nav active state
  // ===============================
  const path = location.pathname;

  const searchActive = path === "/" || path.startsWith("/home");
  const favouritesActive = path.startsWith("/favourites");
  const profileActive = path.startsWith("/profilesettings");

  const handleBottomClick = (target) => {
    if (target === "search") {
      navigate("/home");
    } else if (target === "favourites") {
      if (isLoggedIn) navigate("/favourites");
      else navigate("/login");
    } else if (target === "brand") {
      navigate("/home");
    } else if (target === "inbox") {
      if (!isLoggedIn) {
        navigate("/login");
      } else {
        setInboxOpen((prev) => !prev);
      }
    } else if (target === "profile") {
      if (!isLoggedIn) {
        navigate("/login");
      } else {
        setMenuOpen((prev) => !prev);
      }
    }
  };

  // --------------------------------------------------------------------
  // Render
  // --------------------------------------------------------------------
  return (
    <>
      <header className={`app-navbar ${hidden ? "app-navbar--hidden" : ""}`}>
        {/* DESKTOP NAVBAR */}
        <div className="nav-inner">
          <Link className="brand" to="/">
            <img src={logo} alt="bnbnet logo" className="logo-img" />
          </Link>

          <nav className="nav-right">
            {!loading && isLoggedIn ? (
              <>
                <ul className="nav-links">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/home">Search</Link>
                  </li>
                  <li>
                    <Link to="/favourites">Favorites</Link>
                  </li>

                  {!isSmallScreen && (
                    <li className="inbox-item" ref={inboxRef}>
                      <button
                        className="nav-link-btn"
                        onClick={() => setInboxOpen((prev) => !prev)}
                      >
                        Inbox
                      </button>

                      {inboxOpen && (
                        <InboxDropdown
                          threads={threads}
                          onSelectThread={openThread}
                        />
                      )}
                    </li>
                  )}
                </ul>

                {!isSmallScreen && (
                  <div className="avatar-wrapper" ref={avatarRef}>
                    <button
                      className="avatar-btn"
                      onClick={() => setMenuOpen((prev) => !prev)}
                    >
                      {user?.avatar ? (
                        <img src={user.avatar} className="avatar-img" />
                      ) : (
                        <PiUserCircleFill className="avatar-icon" />
                      )}
                    </button>

                    {menuOpen && (
                      <ProfileMenu
                        onProfileSettings={() => navigate("/profilesettings")}
                        onMyProperties={() => navigate("/myproperties")}
                        onLogout={async () => {
                          await fetch(`${API_BASE}/api/auth/logout`, {
                            method: "POST",
                            credentials: "include",
                          });
                          navigate("/login", { replace: true });
                        }}
                        showExtra={false}
                      />
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <ul className="nav-links">
                  <li>
                    <Link to="/home">Home</Link>
                  </li>
                  <li>
                    <Link to="/support">Support</Link>
                  </li>
                </ul>

                <button
                  className="login-btn"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </>
            )}
          </nav>
        </div>

        {/* MOBILE/TABLET BOTTOM NAVBAR */}
        <nav className="bottom-nav">
          <div className="bottom-nav-inner">
            <button
              type="button"
              className={`bottom-nav-item ${
                searchActive ? "bottom-nav-item--active" : ""
              }`}
              onClick={() => handleBottomClick("search")}
            >
              <span className="bottom-nav-icon-wrapper">
                <FiSearch className="bottom-nav-icon" />
              </span>
              <span className="bottom-nav-label">Search</span>
            </button>

            <button
              type="button"
              className={`bottom-nav-item ${
                favouritesActive ? "bottom-nav-item--active" : ""
              }`}
              onClick={() => handleBottomClick("favourites")}
            >
              <span className="bottom-nav-icon-wrapper">
                <FiHeart className="bottom-nav-icon" />
              </span>
              <span className="bottom-nav-label">Favorites</span>
            </button>

            <button
              type="button"
              className="bottom-nav-item bottom-nav-brand"
              onClick={() => handleBottomClick("brand")}
            >
              <span className="bottom-nav-label bottom-nav-brand-label">
                bnbnet
              </span>
            </button>

            <button
              type="button"
              className="bottom-nav-item"
              ref={bottomInboxButtonRef}
              onClick={() => handleBottomClick("inbox")}
            >
              <span className="bottom-nav-icon-wrapper">
                <HiOutlineChatBubbleLeftRight className="bottom-nav-icon" />
                {unreadCount > 0 && <span className="bottom-nav-badge" />}
              </span>
              <span className="bottom-nav-label">Inbox</span>
            </button>

            <button
              type="button"
              className={`bottom-nav-item ${
                profileActive ? "bottom-nav-item--active" : ""
              }`}
              onClick={() => handleBottomClick("profile")}
            >
              <span className="bottom-nav-icon-wrapper">
                <FiUser className="bottom-nav-icon" />
              </span>
              <span className="bottom-nav-label">Profile</span>
            </button>
          </div>
        </nav>

        {isSmallScreen && inboxOpen && (
          <div ref={inboxRef}>
            <InboxDropdown threads={threads} onSelectThread={openThread} />
          </div>
        )}

        {isSmallScreen && menuOpen && (
          <ProfileMenu
            onProfileSettings={() => navigate("/profilesettings")}
            onMyProperties={() => navigate("/myproperties")}
            onLogout={async () => {
              await fetch(`${API_BASE}/api/auth/logout`, {
                method: "POST",
                credentials: "include",
              });
              navigate("/login", { replace: true });
            }}
            showExtra={true}
          />
        )}
      </header>

      {activeThread && (
        <div ref={chatRef}>
          <ChatBox
            thread={activeThread}
            minimized={chatMinimized}
            enableMinimize={!isSmallScreen}
            onToggleMinimize={
              isSmallScreen ? undefined : () => setChatMinimized((p) => !p)
            }
            onClose={() => setActiveThreadId(null)}
            onSendMessage={(text, attachments) =>
              handleSendMessage(activeThreadId, text, attachments)
            }
          />
        </div>
      )}
    </>
  );
}
