const express = require('express');
const controller = require('../controllers/event.controller');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

const router = express.Router();

router.use(auth);

router.get('/', controller.getAll);
router.get('/kategorite', controller.getCategories);
router.get('/:id', controller.getById);
router.post('/', requireRole('organizator'), controller.create);
router.put('/:id', requireRole('organizator'), controller.update);
router.delete('/:id', requireRole('organizator'), controller.remove);

module.exports = router;