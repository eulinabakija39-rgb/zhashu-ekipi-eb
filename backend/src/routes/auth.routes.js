const express = require('express');
const authService = require('../services/auth.service');

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const result = authService.login(email, password);
  if (!result) return res.status(401).json({ message: 'Email ose fjalekalim i gabuar' });
  res.json(result);
});

module.exports = router;