const express = require('express');     
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser()); // Use cookie-parser middleware to parse cookies in incoming requests
app.use(express.json());
// import the authRouter from the routes folder
const authRouter = require('./routes/auth.routes'); 

// use the authRouter for all routes starting with /api/auth HERE
app.use("/api/auth", authRouter);

module.exports = app;   