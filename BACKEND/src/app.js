// const express = require('express');     
// const cookieParser = require('cookie-parser');
// const cors = require('cors'); // Import the cors middleware
// const app = express();

// app.use(cookieParser()); // Use cookie-parser middleware to parse cookies in incoming requests
// app.use(express.json());
// app.use(cors({
//     origin: 'http://localhost:5173', // Allow requests from this origin (your frontend)
//     credentials: true, // Allow cookies to be sent with requests
// }));    

// const interviewRouter=require()


// // import the authRouter from the routes folder
// const authRouter = require('./routes/auth.routes');


// // use the authRouter for all routes starting with /api/auth HERE
// app.use("/api/auth", authRouter);
// app.use("/api/interview",interviewRouter);


// module.exports = app;           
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