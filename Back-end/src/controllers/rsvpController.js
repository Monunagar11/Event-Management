import { z } from "zod";
import { pool } from "../db.js";
import QRCode from "qrcode";

// Simple unique token
function generateToken() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const submitSchema = z.object({
  eventId: z.coerce.number().int().positive(),
  phoneno: z.string().min(8),
  attending: z.coerce.number().int().positive(),
  isAttending: z.enum(["Yes", "Maybe", "No"])
});

export async function submitRSVP(req, res) {
  const { eventId, phoneno, attending, isAttending } = submitSchema.parse(req.body);
  const userId = req.user.id;

  // Event exists?
  const event = await pool.query(`SELECT capacity FROM events WHERE id=$1`, [eventId]);
  if (event.rows.length === 0)
    return res.status(404).json({ message: "Event not found" });

  // Capacity check for confirmed only
  if (isAttending === "Yes") {
    const confirmed = await pool.query(
      `SELECT COALESCE(SUM(guests),0) AS total FROM rsvps WHERE event_id=$1 AND status='CONFIRMED'`,
      [eventId]
    );
    const total = Number(confirmed.rows[0].total || 0);
    if (total + attending > event.rows[0].capacity) {
      return res.status(400).json({ message: "Event is at capacity" });
    }
  }

  const status =
    isAttending === "Yes"
      ? "CONFIRMED"
      : isAttending === "Maybe"
      ? "MAYBE"
      : "DECLINED";

  const qrToken = generateToken();

  try {
    const r = await pool.query(
      `INSERT INTO rsvps (user_id, event_id, phone, guests, status, qr_token)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [userId, eventId, phoneno, attending, status, qrToken]
    );

    const qrCode = await QRCode.toDataURL(qrToken);
    res.status(201).json({
      success: true,
      ticketId: r.rows[0].id,
      qrCode,
    });

  } catch (err) {
    console.log("Error code:", err.code);

    // ✅ handle duplicate RSVP gracefully
    if (err.code === "23505") {
      return res
        .status(400)
        .json({ message: "You already RSVPed for this event" });
    }

    // ✅ for all other errors
    console.error("Unexpected RSVP error:", err.message);
    return res
      .status(500)
      .json({ message: "Server error while submitting RSVP" });
  }

}


export async function validateQR(req, res) {
  const { qrCode } = z.object({ qrCode: z.string().min(8) }).parse(req.body);

  const r = await pool.query(
    `SELECT r.*, u.name AS user_name, u.email AS user_email, e.title AS event_title, e.date AS event_date
     FROM rsvps r
     JOIN users u ON u.id = r.user_id
     JOIN events e ON e.id = r.event_id
     WHERE r.qr_token=$1`,
    [qrCode]
  );
  if (r.rows.length === 0) return res.json({ valid: false });

  if (!r.rows[0].checked_in) {
    await pool.query(`UPDATE rsvps SET checked_in=true WHERE id=$1`, [r.rows[0].id]);
  }

  res.json({
    valid: true,
    checkedIn: true,
    guest: { name: r.rows[0].user_name, email: r.rows[0].user_email, guests: r.rows[0].guests },
    event: { id: r.rows[0].event_id, title: r.rows[0].event_title, date: r.rows[0].event_date }
  });
}

export async function eventRSVPs(req, res) {
  const { eventId } = z.object({ eventId: z.coerce.number().int().positive() }).parse(req.params);
  // Only host or admin should see attendees → fetch event host first
  const own = await pool.query(`SELECT host_id FROM events WHERE id=$1`, [eventId]);
  if (own.rows.length === 0) return res.status(404).json({ message: "Event not found" });
  if (own.rows[0].host_id !== req.user.id && req.user.role !== "ADMIN")
    return res.status(403).json({ message: "Not allowed" });

  const r = await pool.query(
    `SELECT r.id, r.user_id, r.guests, r.status, r.checked_in, r.created_at,
            u.name, u.email, r.phone
     FROM rsvps r
     JOIN users u ON u.id = r.user_id
     WHERE r.event_id=$1
     ORDER BY r.created_at DESC`,
    [eventId]
  );
  res.json(r.rows);
}


export const getMyRSVPs = async (req, res) => {
  try {
    const userId = req.user?.id; // from auth middleware

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized access — please login" });
    }

    const result = await pool.query(
      `SELECT 
         r.id AS rsvp_id,
         r.status,
         r.guests,
         r.phone,
         r.created_at,
         e.id AS event_id,
         e.title,
         e.date,
         e.location
       FROM rsvps r
       INNER JOIN events e ON r.event_id = e.id
       WHERE r.user_id = $1
       ORDER BY r.created_at DESC`,
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(200).json({ message: "No RSVPs found", data: [] });
    }
    res.status(200).json({ success: true, count: result.rows.length, data: result.rows });
  } catch (err) {
    console.error("❌ Error fetching user RSVPs:", err.message);
    res.status(500).json({ message: "Server error while fetching RSVPs" });
  }
};
