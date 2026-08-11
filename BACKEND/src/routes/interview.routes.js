const express = require("express"); 
const autjhMiddleware = require("../middlewares/auth.middleware");  
const interviewController = require("../controllers/interview.controller");
const upload = require("../models/file.middleware"); // Import the multer middleware for file uploads   

const interviewRouter = express.Router();

/*
@route POST /api/interview
@desc Generate an interview report based on the provided resume, self-description, and job description
@access private
**/

interviewRouter.post("/", autjhMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReport);
module.exports = interviewRouter;