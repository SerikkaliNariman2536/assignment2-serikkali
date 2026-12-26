const express = require('express');
const { listTasks, getTask, createTask, updateTask, deleteTask } = require('../controllers/tasks.controller');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', listTasks);
router.post('/', validate(), createTask);
router.get('/:id', getTask);
router.put('/:id', validate(), updateTask);
router.patch('/:id', validate({ partial: true }), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;