const express = require('express');     

const app = express();

app.use(express.json());
// import the authRouter from the routes folder
const authRouter = require('./routes/auth.routes'); 

// use the authRouter for all routes starting with /api/auth HERE
app.use("/api/auth", authRouter);

module.exports = app;   