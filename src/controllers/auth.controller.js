const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");    

/**
 *
 * @param {*} req
 * @param {*} res
 * @returns
 */
// const registerUserController = async (req, res) => {
//     try {
//         const { username, email, password } = req.body;
//         // Check if the user already exists
//         const existingUser = await userModel.findOne({
//             $or: [{ username }, { email }],
//         });

//         if (existingUser) {
//             return res
//                 .status(400)
//                 .json({ message: "Username or email already exists" });
//         }

//         // Hash the password
//         const hashPassword = await bcrypt.hash(password, 10);
//         const user = await userModel.create({
//             username,
//             email,
//             password: hashPassword,
//         });
//       // Generate JWT token
//         const token = jwt.sign({
            
//             id: user._id },
//              process.env.JWT_SECRET, {
//             expiresIn: "1D",
//         });
//         res.cookie("token", token, )


        

//         // Create a new user
//         const newUser = new userModel({ username, email, password });
//         await newUser.save();
//         res.status(201).json({ message: "User registered successfully" });
//     } catch (error) {
//         console.error("Error registering user:", error);
//         res.status(500).json({ message: "Server error" });
//     }
// };

const registerUserController = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // 1. Check user exists
        const existingUser = await userModel.findOne({
            $or: [{ username }, { email }],
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Username or email already exists",
            });
        }

        // 2. Hash password
        const hashPassword = await bcrypt.hash(password, 10);

        // 3. Create user (ONLY ONCE)
        const user = await userModel.create({
            username,
            email,
            password: hashPassword,
        });

        // 4. Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 5. Send cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // production me true
            maxAge: 24 * 60 * 60 * 1000,
        });

        // 6. Response
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
            token,
        });

    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({ message: "Server error" });
    }
};
//login controller will be here
async function loginUserController(req, res) {
    // Implement login logic here
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }       
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, {
        httpOnly: true, 
        secure: false, // production me true    
        maxAge: 24 * 60 * 60 * 1000,    
    });
    res.status(200).json({
        message: "Login successful",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        },
        token,
    });

}





module.exports = {
    registerUserController,
    loginUserController,
};
