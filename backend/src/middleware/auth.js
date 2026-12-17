const authService = require('../services/auth.service');

module.exports = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');
  try {
    req.user = authService.verify(token);
    next();
  } catch {
    res.status(401).json({ message: 'Duhet te kycesh' });
  }
};