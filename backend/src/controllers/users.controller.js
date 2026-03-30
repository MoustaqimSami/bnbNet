import { connectDB } from "../lib/db.js";
import bcrypt from "bcrypt";

export const getAllUsersForAdmin = async (req, res) => {
  try {
    const [rows] = await connectDB.query(
      `
      SELECT 
        user_id,
        first_name,
        last_name,
        preferred_name,
        username,
        avatar,
        email,
        phone_number,
        role,
        status,
        created_at
      FROM users
      WHERE role != 'Admin'
      ORDER BY user_id ASC
      `
    );

    res.json(rows);

  } catch (err) {
    console.error("Error fetching users for admin:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};



export const banUserByAdmin = async (req, res) => {
  const { userId } = req.params;

  try {
    const [result] = await connectDB.query(
      `
      DELETE FROM users
      WHERE user_id = ?
    `,
      [userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ message: "Failed to delete user" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.user_id; // authMiddleware provides user_id
    const { firstName, lastName, preferredName, username, phoneNumber, status, profilePic } = req.body;

    const connection = await connectDB.getConnection();

    await connection.execute(
      `
      UPDATE users
      SET first_name = ?, last_name = ?, preferred_name = ?, username = ?, phone_number = ?, status = ?, avatar = ?
      WHERE user_id = ?
      `,
      [firstName, lastName, preferredName, username, phoneNumber, status, profilePic, userId]
    );

    connection.release();
    return res.json({ message: "Profile updated successfully" });

  } catch (err) {
    console.error("Error updating profile:", err);
    return res.status(500).json({ error: "Failed to update profile" });
  }
};

export const getProfileByID = async (req, res) => {
  try {
    const userId = req.params.id; // from auth middleware
    const [rows] = await connectDB.query(
      `SELECT first_name, last_name, preferred_name, username, email, phone_number, avatar, status
       FROM users
       WHERE user_id = ?`,
      [userId]
    );

    if (!rows.length) return res.status(404).json({ message: "User not found" });

    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.user_id; // from auth middleware
    const [rows] = await connectDB.query(
      `SELECT first_name, last_name, preferred_name, username, email, phone_number, avatar, status
       FROM users
       WHERE user_id = ?`,
      [userId]
    );

    if (!rows.length) return res.status(404).json({ message: "User not found" });

    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// pls pls pls work

export const changePassword = async (req, res) => {
  try {
    const userId = req.user.user_id; // from auth middleware
    const { currentPassword, newPassword } = req.body;

    // Get hashed password from DB
    const [rows] = await connectDB.query(
      "SELECT password FROM users WHERE user_id = ?",
      [userId]
    );

    if (!rows.length) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, rows[0].password);
    if (!isMatch) return res.status(400).json({ message: "Current password is incorrect" });

    // Hash new password
    const hashed = await bcrypt.hash(newPassword, 10);

    await connectDB.query(
      "UPDATE users SET password = ? WHERE user_id = ?",
      [hashed, userId]
    );

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("Error changing password:", err);
    res.status(500).json({ message: "Failed to change password" });
  }
};


export const deleteCurrentUser = async (req, res) => {
  try {
    const userId = req.user.user_id; // provided by authMiddleware

    const [result] = await connectDB.query(
      `DELETE FROM users WHERE user_id = ?`,
      [userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Account deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ message: "Failed to delete account" });
  }
};