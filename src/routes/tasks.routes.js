const express = require('express');
const { listTasks, getTask } = require('../controllers/tasks.controller');

const router = express.Router();

router.get('/', listTasks);
router.get('/:id', getTask);

module.exports = router;