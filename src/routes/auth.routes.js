const express = require("express");
const authcontroller = require("../controllers/auth.controller");   

const authRouter = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public   
 */
authRouter.post("/register", authcontroller.registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login a user with email and password
 * @access Public
 */
authRouter.post("/register", authcontroller.registerUserController);
authRouter.post("/login", authcontroller.loginUserController);
module.exports = authRouter;    