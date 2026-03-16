function errorMiddleware(err, req, res, next) {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Erro interno";

  res.status(statusCode).json({ message });
}

module.exports = errorMiddleware;