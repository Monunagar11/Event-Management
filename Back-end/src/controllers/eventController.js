import { pool } from "../db.js";


// ✅ Create new event
export const createEvent = async (req, res) => {
  try {
    const { title, description, location, date_time, capacity, price } = req.body;
    const host_id = req.user.id; // from auth middleware

    const result = await pool.query(
      `INSERT INTO events (title, description, location, date, capacity, price, host_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [title, description, location, date_time, capacity, price, host_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Event not found or unauthorized" });
    }
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating event:", err.message);
    res.status(500).json({ message: "Server error while creating event" });
  }
};

// ✅ Update existing event
export const updateEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, location, date_time, capacity, price } = req.body;
    const host_id = req.user.id; // from auth middleware

    const result = await pool.query(
      `UPDATE events SET title=$1, description=$2, location=$3, date=$4, capacity=$5, price=$6, host_id=$7
       WHERE id=$8 RETURNING *`,
      [title, description, location, date_time, capacity, price, host_id, id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error updating event:", err.message);
    res.status(500).json({ message: "Server error while creating event" });
  }
};

// ✅ Fetch all events (for public browsing)
export const getAllEvents = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT e.*, COUNT(r.id) AS rsvp_count
       FROM events e
       LEFT JOIN rsvps r ON e.id = r.event_id
       GROUP BY e.id
       ORDER BY e.date ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching events:", err.message);
    res.status(500).json({ message: "Server error while fetching events" });
  }
};

// ✅ Fetch only logged-in user's events
export const getMyEvents = async (req, res) => {
  try {
    const host_id = req.user.id;

    const result = await pool.query(
      `SELECT e.*, COUNT(r.id) AS rsvp_count
       FROM events e
       LEFT JOIN rsvps r ON e.id = r.event_id
       WHERE e.host_id = $1
       GROUP BY e.id
       ORDER BY e.date DESC`,
      [host_id]
    );console.log(result.rows)

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching my events:", err.message);
    res.status(500).json({ message: "Server error while fetching your events" });
  }
};

// ✅ Fetch single event by ID
export const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT e.*, COUNT(r.id) AS rsvp_count
       FROM events e
       LEFT JOIN rsvps r ON e.id = r.event_id
       WHERE e.id = $1
       GROUP BY e.id`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching event:", err.message);
    res.status(500).json({ message: "Server error while fetching event" });
  }
};

// ✅ Delete event
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const host_id = req.user.id;

    const result = await pool.query(
      "DELETE FROM events WHERE id = $1 AND host_id = $2 RETURNING *",
      [id, host_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Event not found or not authorized" });
    }

    res.json({ message: "Event deleted successfully", id });
  } catch (err) {
    console.error("Error deleting event:", err.message);
    res.status(500).json({ message: "Server error while deleting event" });
  }
};
