import React from "react";
import "./InboxDropdown.css";

export default function InboxDropdown({ threads, onSelectThread }) {
  const total = threads.length;

  return (
    <div className="inbox-dropdown">
      <div className="inbox-arrow" />
      <div className="inbox-card">
        <div className="inbox-header-row">
          <span className="inbox-header-title">Inbox</span>
          {total > 0 && (
            <span className="inbox-header-count">
              {total} {total === 1 ? "conversation" : "conversations"}
            </span>
          )}
        </div>

        <div className="inbox-divider" />

        <div className="inbox-list">
          {threads.map((thread) => (
            <button
              key={thread.id}
              type="button"
              className={`inbox-thread ${thread.status === "unread" ? "unread" : ""}`}
              onClick={() => onSelectThread(thread.id)}
            >
              <div className="inbox-thread-inner">
                <div className="inbox-avatar">
                  {thread.avatar ? (
                    <img
                      src={thread.avatar}
                      alt={thread.name}
                      className="inbox-avatar-img"
                    />
                  ) : (
                    <div className="inbox-avatar-circle">
                      {thread.name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                  )}
                </div>

                <div className="inbox-thread-content">
                  <div className="inbox-thread-top">
                    <span className="inbox-thread-name">{thread.name}</span>
                    <span className="inbox-thread-time">{thread.time}</span>
                  </div>
                  <p className="inbox-thread-preview">{thread.lastMessage}</p>
                </div>
              </div>
            </button>
          ))}

          {threads.length === 0 && (
            <div className="inbox-empty">No messages yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
