export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: "File is too large. Maximum size is 10MB." });
  }

  console.error(err);
  return res.status(500).json({ error: "Something went wrong. Please try again." });
}

export function notFoundHandler(req, res) {
  res.status(404).json({ error: "Route not found." });
}
