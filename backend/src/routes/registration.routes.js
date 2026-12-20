const express = require('express');
const controller = require('../controllers/registration.controller');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.delete('/:id', controller.remove);

module.exports = router;