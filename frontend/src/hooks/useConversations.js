import { useEffect, useState, useRef } from "react";

export default function useConversations(API_BASE, isLoggedIn) {
    const [threads, setThreads] = useState([]);
    const [activeThreadId, setActiveThreadId] = useState(null);
    const [chatMinimized, setChatMinimized] = useState(false);
    const pollingRef = useRef(null);

    /* --------------------------------------------------------
       LOAD ALL CONVERSATIONS (MERGE WITH EXISTING OVERRIDES)
    -------------------------------------------------------- */
    useEffect(() => {
        if (!isLoggedIn) return;
        loadConversations();
    }, [isLoggedIn]);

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

            // FIX: Merge backend results with existing (temp) thread data
            setThreads((prev) => {
                const merged = backendThreads.map((t) => {
                    const existing = prev.find((p) => p.id === t.id);

                    if (!existing) return t;

                    return {
                        ...t,
                        // Keep better frontend values if present
                        name: existing.name || t.name,
                        avatar: existing.avatar || t.avatar,
                        status: existing.status || t.status,
                    };
                });
                return [...merged];
            });
        } catch (err) {
            console.error("Error loading conversations:", err);
        }
    }

    /* --------------------------------------------------------
       LOAD MESSAGES FOR A THREAD
    -------------------------------------------------------- */
    async function loadMessages(threadId) {
        if (!threadId || threadId === "support") return;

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
                    t.id === threadId
                        ? { ...t, messages: data.messages || [] }
                        : t
                )
            );
        } catch (err) {
            console.error("Error loading messages:", err);
        }
    }

    /* --------------------------------------------------------
       OPEN A THREAD — APPLY TEMP THREAD DATA
    -------------------------------------------------------- */
    const openThread = (id) => {
        if (!id) return;

        // Check for injected thread data from Message Host / Admin → User
        if (window.__bnbnetThreadData) {
            const tmp = window.__bnbnetThreadData;
            window.__bnbnetThreadData = null;

            setThreads((prev) => {
                const exists = prev.some((t) => t.id === tmp.id);

                if (!exists) {
                    // Creates temp thread immediately
                    return [...prev, { ...tmp, status: "read", messages: [] }];
                }

                // Merge with existing thread (preserve name/avatar)
                return prev.map((t) =>
                    t.id === tmp.id
                        ? { ...t, ...tmp, status: "read" }
                        : t
                );
            });
        } else {
            // Normal open — just mark thread as read
            setThreads((prev) =>
                prev.map((t) =>
                    t.id === id ? { ...t, status: "read" } : t
                )
            );
        }

        setActiveThreadId(id);
        setChatMinimized(false);
        loadMessages(id);
    };

    const closeThread = () => {
        setActiveThreadId(null);
        setChatMinimized(false);
    };

    /* --------------------------------------------------------
       POLLING FOR LIVE MESSAGES
    -------------------------------------------------------- */
    useEffect(() => {
        if (!activeThreadId || activeThreadId === "support") return;

        pollingRef.current = setInterval(() => {
            loadMessages(activeThreadId);
        }, 2000);

        return () => clearInterval(pollingRef.current);
    }, [activeThreadId]);

    /* --------------------------------------------------------
       SEND MESSAGE
    -------------------------------------------------------- */
    const sendMessage = async (threadId, text, attachments) => {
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
                    ? {
                        ...t,
                        messages: [...t.messages, tempMsg],
                        lastMessage: text,
                    }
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
    };

    /* --------------------------------------------------------
       EVENT LISTENERS (Admin & User)
    -------------------------------------------------------- */
    useEffect(() => {
        const handler = (e) => {
            const { conversationID, threadData } = e.detail;

            window.__bnbnetThreadData = {
                ...threadData,
                id: String(conversationID),
                conversationID: String(conversationID),
            };

            openThread(String(conversationID));
        };

        window.addEventListener("bnbnet:openConversation", handler);
        return () =>
            window.removeEventListener("bnbnet:openConversation", handler);
    }, [openThread]);

    useEffect(() => {
        const handler = (e) => {
            const { conversationID, threadData } = e.detail;

            window.__bnbnetThreadData = {
                ...threadData,
                id: String(conversationID),
                conversationID: String(conversationID),
            };

            openThread(String(conversationID));
        };

        window.addEventListener("bnbnet:adminOpenConversation", handler);
        return () =>
            window.removeEventListener("bnbnet:adminOpenConversation", handler);
    }, [openThread]);

    return {
        threads,
        activeThreadId,
        chatMinimized,
        setChatMinimized,
        openThread,
        closeThread,
        sendMessage,
    };
}
