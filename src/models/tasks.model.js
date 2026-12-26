const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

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

function isDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const midnight = `${value}T00:00:00.000Z`;
    return new Date(midnight).toJSON() === midnight;
}

function validateTask({ title, status, description, dueDate }, { partial = false } = {}) {
    const errors = [];

    if ((!partial || title !== undefined) &&
        (typeof title !== 'string' || title.length < 1 || title.length > 100)) {
        errors.push('title must be a string from 1 to 100 characters');
    }

    if ((!partial || status !== undefined) &&
        !['todo', 'in-progress', 'done'].includes(status)) {
        errors.push('status must be one of: todo, in-progress, done');
    }

    if (description !== undefined && typeof description !== 'string') {
        errors.push('description must be a string');
    }

    if (dueDate !== undefined && !isDate(dueDate)) {
        errors.push('dueDate must be a valid date in YYYY-MM-DD format');
    }

    return errors;
}

let pendingWrite = Promise.resolve();

function writeTasks(change) {
    const operation = pendingWrite.then(async () => {
        const tasks = await readTasks();
        const result = change(tasks);

        if (result === undefined) {
            return undefined;
        }

        const temporaryFile = `${tasksFile}.tmp`;
        await fs.writeFile(temporaryFile, JSON.stringify(tasks, null, 2) + '\n', 'utf8');
        await fs.rename(temporaryFile, tasksFile);

        return result;
    });

    pendingWrite = operation.catch(() => { });
    return operation;
}

async function createTask(input) {
    const now = new Date().toISOString();

    const task = {
        id: randomUUID(),
        title: input.title,
        status: input.status,
        description: input.description,
        dueDate: input.dueDate,
        createdAt: now,
        updatedAt: now,
    };

    return writeTasks((tasks) => {
        tasks.push(task);
        return task;
    });
}

async function updateTask(id, input, { partial = false } = {}) {
    return writeTasks((tasks) => {
        const index = tasks.findIndex((task) => task.id === id);

        if (index === -1) {
            return undefined;
        }

        const current = tasks[index];
        const updated = partial
            ? { ...current }
            : { id: current.id, createdAt: current.createdAt };

        for (const field of ['title', 'status', 'description', 'dueDate']) {
            if (Object.hasOwn(input, field)) {
                updated[field] = input[field];
            }
        }

        updated.updatedAt = new Date().toISOString();
        tasks[index] = updated;
        return updated;
    });
}

async function deleteTask(id) {
    return writeTasks((tasks) => {
        const index = tasks.findIndex((task) => task.id === id);

        if (index === -1) {
            return undefined;
        }

        const [deletedTask] = tasks.splice(index, 1);
        return deletedTask;
    });
}

module.exports = {
    readTasks,
    filterTasksByStatus,
    findTaskById,
    validateTask,
    createTask,
    updateTask,
    deleteTask,
};