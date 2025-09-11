import bcrypt from "bcryptjs";
import { z } from "zod";
import { pool } from "../db.js";
import { signToken } from "../utils/tokens.js";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["USER", "HOST"])
});

export async function register(req, res) {
  const { name, email, password, role } = registerSchema.parse(req.body);
  const hashed = await bcrypt.hash(password, 10);
  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)
       RETURNING id, name, email, role`,
      [name, email, hashed, role]
    );
    const user = result.rows[0];
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    res.status(201).json({ user, token });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(400).json({ message: "Email already registered" });
    }
    throw err;
  }
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export async function login(req, res) {
  const { email, password } = loginSchema.parse(req.body);
  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
  const user = result.rows[0];
  if (!user) return res.status(400).json({ message: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });
  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
}
