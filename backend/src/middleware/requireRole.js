const { users } = require('../data/db');

module.exports = (...roles) => (req, res, next) => {
  const user = users.find((u) => u.id === (req.user && req.user.id));
  if (!user || !roles.includes(user.roli)) {
    return res.status(403).json({ message: 'Nuk ke leje për këtë veprim' });
  }
  next();
};