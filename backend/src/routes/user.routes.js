const express = require('express');
const controller = require('../controllers/user.controller');
const auth = require('../middleware/auth');
const { users } = require('../data/db');

const router = express.Router();

router.use(auth);

router.use((req, res, next) => {
  const user = users.find((u) => u.id === req.user.id);
  if (!user || user.roli !== 'organizator') {
    return res.status(403).json({ message: 'Nuk ke leje për këtë veprim' });
  }
  next();
});

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.delete('/:id', controller.remove);

module.exports = router;