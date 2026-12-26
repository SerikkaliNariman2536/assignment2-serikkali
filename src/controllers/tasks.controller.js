const tasksModel = require('../models/tasks.model');

async function listTasks(req, res) {
    const queryStatus = req.query.status;
    const status = Array.isArray(queryStatus) ? queryStatus[0] : queryStatus;

    const tasks = status === undefined
        ? await tasksModel.readTasks()
        : await tasksModel.filterTasksByStatus(status);

    return res.json({ count: tasks.length, data: tasks });
}

async function getTask(req, res) {
    const task = await tasksModel.findTaskById(req.params.id);

    if (!task) {
        return res.status(404).json({
            error: { status: 404, message: 'Task not found' },
        });
    }

    return res.json({ data: task });
}

async function createTask(req, res) {
    const task = await tasksModel.createTask(req.body);

    return res
        .status(201)
        .set('Location', `/api/tasks/${task.id}`)
        .json({ data: task });
}

async function updateTask(req, res) {
    const task = await tasksModel.updateTask(req.params.id, req.body, {
        partial: req.method === 'PATCH',
    });

    if (!task) {
        return res.status(404).json({
            error: { status: 404, message: 'Task not found' },
        });
    }

    return res.status(200).json({ data: task });
}

async function deleteTask(req, res) {
    const task = await tasksModel.deleteTask(req.params.id);

    if (!task) {
        return res.status(404).json({
            error: { status: 404, message: 'Task not found' },
        });
    }

    return res.status(204).end();
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };