export function errorHandler(err, req, res, next) {
  // zod errors
  if (err?.issues?.length) {
    return res.status(400).json({ message: "Validation error", details: err.issues });
  }
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Server error" });
}
