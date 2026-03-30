import React, { useEffect, useRef, useState } from "react";
import { FaTimes, FaChevronUp, FaChevronDown } from "react-icons/fa";
import { LuSend } from "react-icons/lu";
import "./Chatbox.css";

export default function ChatBox({
  thread,
  minimized,
  onToggleMinimize,
  onClose,
  onSendMessage,
  enableMinimize = true,
}) {
  const [draft, setDraft] = useState("");
  const bodyRef = useRef(null);
  const textareaRef = useRef(null);

  const sendMessage = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (onSendMessage) onSendMessage(trimmed);
    setDraft("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const autoResizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const maxHeight = 140;
    el.style.height = Math.min(el.scrollHeight, maxHeight) + "px";
  };

  const handleDraftChange = (e) => {
    setDraft(e.target.value);
    autoResizeTextarea();
  };

  const effectiveMinimized = enableMinimize ? minimized : false;

  useEffect(() => {
    if (!effectiveMinimized && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [thread.messages.length, effectiveMinimized]);

  return (
    <div className="chat-dock">
      <div
        className={`chat-box ${
          effectiveMinimized ? "chat-box--minimized" : ""
        }`}
      >
        <header className="chat-header">
          <div className="chat-header-left">
            <div className="chat-avatar">
              {thread.avatar ? (
                <img
                  src={thread.avatar}
                  alt={thread.name}
                  className="chat-avatar-img"
                />
              ) : (
                <div className="chat-avatar-circle">
                  {thread.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="chat-header-text">
              <span className="chat-header-name">{thread.name}</span>
            </div>
          </div>
          <div className="chat-header-actions">
            {enableMinimize && (
              <button
                type="button"
                className="chat-icon-btn"
                onClick={onToggleMinimize}
              >
                {effectiveMinimized ? <FaChevronUp /> : <FaChevronDown />}
              </button>
            )}
            <button type="button" className="chat-icon-btn" onClick={onClose}>
              <FaTimes />
            </button>
          </div>
        </header>

        {!effectiveMinimized && (
          <>
            <div className="chat-body" ref={bodyRef}>
              {thread.messages.map((msg, index) => {
                const next = thread.messages[index + 1];
                const hasNextSameSide = next && next.side === msg.side;
                const rowClasses = [
                  "chat-msg-row",
                  `chat-msg-row--${msg.side}`,
                  hasNextSameSide ? "chat-msg-row--compact" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                const bubbleClasses = [
                  "chat-msg-bubble",
                  hasNextSameSide && msg.side === "incoming"
                    ? "chat-msg-bubble--incoming-has-next"
                    : "",
                  hasNextSameSide && msg.side === "outgoing"
                    ? "chat-msg-bubble--outgoing-has-next"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <div key={msg.id} className={rowClasses}>
                    <div className={bubbleClasses}>
                      <p className="chat-msg-text">{msg.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <form className="chat-input-row" onSubmit={handleSubmit}>
              <textarea
                ref={textareaRef}
                className="chat-input"
                placeholder="Type a message"
                value={draft}
                onChange={handleDraftChange}
                onKeyDown={handleKeyDown}
                rows={1}
              />
              <button type="submit" className="chat-send-btn">
                <LuSend />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
