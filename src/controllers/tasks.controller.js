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

module.exports = { listTasks, getTask };