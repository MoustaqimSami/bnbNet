// authController.js
import { connectDB } from "../lib/db.js";
import bcrypt from "bcrypt";
import { createToken } from "../utils/createToken.js";

const isProd = process.env.NODE_ENV === "production";

/* ===========================================================
   SIGNUP
   =========================================================== */
export async function signup(req, res) {
  try {
    const connection = await connectDB.getConnection();

    const {
      first_name,
      last_name,
      username,
      email,
      password
    } = req.body || {};

    if (!first_name || !last_name || !username || !email || !password) {
      return res.status(400).json({ error: "Please fill all fields." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user with default role = "User"
    const [result] = await connection.execute(
      `INSERT INTO users 
      (first_name, last_name, avatar, username, email, password)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        first_name.trim(),
        last_name.trim(),
        "https://avatar.iran.liara.run/public",
        username.trim(),
        email.trim().toLowerCase(),
        hashedPassword,
      ]
    );

    // Fetch full user
    const [userRows] = await connection.execute(
      "SELECT user_id, email, username, role FROM users WHERE user_id = ? LIMIT 1",
      [result.insertId]
    );

    const user = userRows[0];
    connection.release();

    // CREATE JWT
    const token = createToken({
      user_id: user.user_id,
      username: user.username,
      email: user.email,
      role: user.role
    });

    // SET COOKIE
    res.cookie("bnb_token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: "Signup successful",
      user: {
        user_id: user.user_id,
        first_name,
        last_name,
        username,
        email: user.email,
        role: user.role
      },
    });

  } catch (err) {
    console.error("Signup error:", err);

    // Duplicate entry detection (username or email)
    if (err.code === "ER_DUP_ENTRY") {
      if (err.message.includes("username")) {
        return res.status(409).json({ error: "Username already exists." });
      }
      if (err.message.includes("email")) {
        return res.status(409).json({ error: "Email already exists." });
      }
      return res.status(409).json({ error: "User already exists." });
    }

    return res.status(500).json({ error: "Server error" });
  }
}

/* ===========================================================
   LOGIN
   =========================================================== */
export async function login(req, res) {
  try {
    const connection = await connectDB.getConnection();
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required." });
    }

    const [rows] = await connection.execute(
      `SELECT user_id, first_name, last_name, username, email, password, role
       FROM users WHERE email = ? LIMIT 1`,
      [email.trim().toLowerCase()]
    );

    connection.release();

    if (!rows.length)
      return res.status(401).json({ error: "Invalid credentials." });

    const user = rows[0];

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ error: "Invalid credentials." });

    // CREATE JWT
    const token = createToken({
      user_id: user.user_id,
      username: user.username,
      email: user.email,
      role: user.role
    });

    // SET COOKIE
    res.cookie("bnb_token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: "Login successful",
      user: {
        user_id: user.user_id,
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        email: user.email,
        role: user.role
      },
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

/* ===========================================================
   LOGOUT
   =========================================================== */
export function logout(req, res) {
  res.clearCookie("bnb_token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "None" : "Lax",
  });

  return res.json({ message: "Logged out successfully" });
}
