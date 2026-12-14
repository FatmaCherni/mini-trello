const { ZodError } = require("zod");

function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Données invalides",
      errors: err.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
    });
  }

  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: err.message || "Erreur serveur" });
}

module.exports = errorHandler;