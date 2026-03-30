import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
  const token = req.cookies.bnb_token;

  if (!token)
    return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // user_id + email + role + username available here
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}