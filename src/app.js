const express = require('express');
const tasksRouter = require('./routes/tasks.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const methodNotAllowed = require('./middleware/methodNotAllowed');

const app = express();
const rootMethodNotAllowed = methodNotAllowed('GET');

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
    .head(rootMethodNotAllowed)
    .get((req, res) => {
        res.json({ name: 'Tasks API' });
    })
    .all(rootMethodNotAllowed);

app.use('/api/tasks', tasksRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;