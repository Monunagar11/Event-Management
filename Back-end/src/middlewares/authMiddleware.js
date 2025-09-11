import { verifyToken } from "../utils/tokens.js";

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    req.user = verifyToken(token); // { id, email, role }
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

export function requireHost(req, res, next) {
  if (req.user?.role === "HOST" || req.user?.role === "ADMIN") return next();
  return res.status(403).json({ message: "Host role required" });
}
