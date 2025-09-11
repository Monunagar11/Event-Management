import app from "./app.js";
import "./db.js"; // ensure DB connects on boot

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
