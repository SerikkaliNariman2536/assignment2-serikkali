const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ name: 'Tasks API' });
});

module.exports = app;