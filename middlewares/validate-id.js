module.exports = (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: 'id must be a positive integer' });
  }
  next();
};