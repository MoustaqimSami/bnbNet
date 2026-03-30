// controllers/conversation.controller.js
import { connectDB } from "../lib/db.js";

/* ===========================================================
   Helper
   =========================================================== */
function normalizePair(a, b) {
  const user1 = Math.min(a, b);
  const user2 = Math.max(a, b);
  return { user1, user2 };
}

/* ===========================================================
   Start or return a conversation
   =========================================================== */
export async function startConversation(req, res) {
  const currentUserId = req.user.user_id;
  const { userId: otherUserId } = req.body || {};

  if (!otherUserId) {
    return res.status(400).json({ error: "userId is required." });
  }

  if (Number(otherUserId) === Number(currentUserId)) {
    return res.status(400).json({ error: "Cannot start conversation with yourself." });
  }

  const { user1, user2 } = normalizePair(currentUserId, Number(otherUserId));
  const connection = await connectDB.getConnection();

  try {
    await connection.beginTransaction();

    const [existing] = await connection.query(
      "SELECT conversationID FROM conversation WHERE user1 = ? AND user2 = ? FOR UPDATE",
      [user1, user2]
    );

    let conversationID;

    if (existing.length > 0) {
      conversationID = existing[0].conversationID;
    } else {
      const [result] = await connection.query(
        "INSERT INTO conversation (user1, user2) VALUES (?, ?)",
        [user1, user2]
      );
      conversationID = result.insertId;
    }

    await connection.commit();
    res.json({ conversationID });
  } catch (err) {
    console.error("Error creating conversation:", err);
    await connection.rollback();
    res.status(500).json({ error: "Failed to start conversation." });
  } finally {
    connection.release();
  }
}

/* ===========================================================
   Get user's conversations
   =========================================================== */
export async function getConversations(req, res) {
  const currentUserId = req.user.user_id;
  const connection = await connectDB.getConnection();

  try {
    const [rows] = await connection.query(
      `
      SELECT
        c.conversationID AS id,
        IF(c.user1 = ?, c.user2, c.user1) AS otherUserId,
        u.first_name,
        u.last_name,
        u.avatar,
        m.messageText AS lastMessage,
        m.timeSent AS lastTime,
        m.sender_id AS lastSenderId
      FROM conversation c
      JOIN users u
        ON u.user_id = IF(c.user1 = ?, c.user2, c.user1)
      LEFT JOIN message m
        ON m.messageID = (
          SELECT messageID
          FROM message
          WHERE conversationID = c.conversationID
          ORDER BY timeSent DESC
          LIMIT 1
        )
      WHERE c.user1 = ? OR c.user2 = ?
      ORDER BY m.timeSent DESC;
      `,
      [currentUserId, currentUserId, currentUserId, currentUserId]
    );

    const threads = rows.map((r) => {
      let status = "read";
      if (r.lastSenderId && r.lastSenderId !== currentUserId) {
        status = "unread";
      }

      return {
        id: String(r.id),
        name: r.first_name || "Guest",
        avatar: r.avatar || null,
        time: r.lastTime ? new Date(r.lastTime).toLocaleString() : "",
        lastMessage: r.lastMessage || "",
        status,
      };
    });

    res.json({ threads });
  } catch (err) {
    console.error("Error fetching conversations:", err);
    res.status(500).json({ error: "Failed to fetch conversations." });
  } finally {
    connection.release();
  }
}

/* ===========================================================
   Get messages in a conversation
   =========================================================== */
export async function getMessages(req, res) {
  const currentUserId = req.user.user_id;
  const { id } = req.params;

  const connection = await connectDB.getConnection();

  try {
    const [convo] = await connection.query(
      "SELECT * FROM conversation WHERE conversationID = ? AND (user1 = ? OR user2 = ?)",
      [id, currentUserId, currentUserId]
    );

    if (convo.length === 0) {
      return res.status(404).json({ error: "Conversation not found." });
    }

    const [rows] = await connection.query(
      `
      SELECT messageID, sender_id, messageText, timeSent
      FROM message
      WHERE conversationID = ?
      ORDER BY timeSent ASC
      `,
      [id]
    );

    const messages = rows.map((m) => ({
      id: String(m.messageID),
      side: m.sender_id === currentUserId ? "outgoing" : "incoming",
      text: m.messageText,
      time: new Date(m.timeSent).toLocaleString(),
    }));

    res.json({ messages });
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ error: "Failed to fetch messages." });
  } finally {
    connection.release();
  }
}

/* ===========================================================
   Send a message
   =========================================================== */
export async function sendMessage(req, res) {
  const currentUserId = req.user.user_id;
  const { id } = req.params;
  const { text } = req.body || {};

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Message text cannot be empty." });
  }

  const connection = await connectDB.getConnection();

  try {
    const [convo] = await connection.query(
      "SELECT * FROM conversation WHERE conversationID = ? AND (user1 = ? OR user2 = ?)",
      [id, currentUserId, currentUserId]
    );

    if (convo.length === 0) {
      return res.status(404).json({ error: "Conversation not found." });
    }

    const [result] = await connection.query(
      `
      INSERT INTO message (conversationID, sender_id, messageText)
      VALUES (?, ?, ?)
      `,
      [id, currentUserId, text.trim()]
    );

    const [rows] = await connection.query(
      `
      SELECT messageID, sender_id, messageText, timeSent
      FROM message
      WHERE messageID = ?
      `,
      [result.insertId]
    );

    const m = rows[0];

    res.status(201).json({
      message: {
        id: String(m.messageID),
        side: "outgoing",
        text: m.messageText,
        time: new Date(m.timeSent).toLocaleString(),
      },
    });
  } catch (err) {
    console.error("Error sending message:", err);
    res.status(500).json({ error: "Failed to send message." });
  } finally {
    connection.release();
  }
}