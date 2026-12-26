const express = require('express');
const { listTasks, getTask, createTask, updateTask, deleteTask } = require('../controllers/tasks.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

const listMethodNotAllowed = methodNotAllowed('GET, POST');
const taskMethodNotAllowed = methodNotAllowed('GET, PUT, PATCH, DELETE');

router.route('/')
    .head(listMethodNotAllowed)
    .get(listTasks)
    .post(validate(), createTask)
    .all(listMethodNotAllowed);

router.route('/:id')
    .head(taskMethodNotAllowed)
    .get(getTask)
    .put(validate(), updateTask)
    .patch(validate({ partial: true }), updateTask)
    .delete(deleteTask)
    .all(taskMethodNotAllowed);
module.exports = router;