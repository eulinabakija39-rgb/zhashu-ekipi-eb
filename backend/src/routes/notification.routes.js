const express = require('express');
const notificationService = require('../services/notification.service');

const router = express.Router();

router.get('/:userId', (req, res, next) => {
  try {
    const userId = Number(req.params.userId);
    res.json(notificationService.perPerdoruesin(userId));
  } catch (err) {
    next(err);
  }
});

module.exports = router;