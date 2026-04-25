const express = require('express');
const app = express();
const expenseRoutes = require('./src/routes/expenseRoutes');
const { PORT } = require('./src/config/env');

const morgan = require('morgan');

app.use(express.json());
app.use(morgan(':method :url :status :response-time ms'));

// Routes
app.use('/expenses', expenseRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
});

app.use((err, req, res, next) => {
    const status = err.status || 500;
    process.stderr.write(
        `${JSON.stringify({
            level: 'error',
            method: req.method,
            route: req.originalUrl,
            status,
            message: err.message,
            stack: err.stack,
            timestamp: new Date().toISOString()
        })}\n`
    );

    if (res.headersSent) {
        return next(err);
    }

    const message = status >= 500 ? 'Internal Server Error' : err.message;
    return res.status(status).json({ error: message });
});

app.listen(PORT, () => {
    process.stdout.write(`Server is running on port ${PORT}\n`);
});
