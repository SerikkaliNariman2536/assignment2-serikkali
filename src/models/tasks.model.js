const fs = require('node:fs/promises');
const path = require('node:path');

const tasksFile = path.join(__dirname, '..', '..', 'data', 'tasks.json');

async function readTasks() {
    const text = await fs.readFile(tasksFile, 'utf8');
    return JSON.parse(text);
}

async function filterTasksByStatus(status) {
    const tasks = await readTasks();
    return tasks.filter(
        task => task.status.toLowerCase() === status.toLowerCase()
    );
}

async function findTaskById(id) {
    const tasks = await readTasks();
    return tasks.find(task => task.id === id);
}

module.exports = { readTasks, filterTasksByStatus, findTaskById };