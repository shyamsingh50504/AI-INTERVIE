          
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cookieParser());
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// Routes
const authRouter = require('./routes/auth.routes');
const interviewRouter = require('./routes/interview.routes');

// Auth routes
app.use('/api/auth', authRouter);

// Interview routes
app.use('/api/interview', interviewRouter);

module.exports = app;