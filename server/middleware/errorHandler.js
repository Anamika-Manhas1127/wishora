export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors).map((item) => item.message).join(' ') });
  }
  if (error.code === 11000) return res.status(409).json({ message: 'A card with this information already exists.' });
  res.status(500).json({ message: 'Something went wrong on the server.' });
}
