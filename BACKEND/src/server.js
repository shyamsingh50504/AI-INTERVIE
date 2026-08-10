require("dotenv").config();
const connectDB = require('./config/db'); 
const app = require('./app');
const invokeGenAI = require('./services/ai.service').invokeGenAI;

const{resume, selfDescription, jobDescription} = require('./services/ai.service'); 
const generateInterviewReport = require('./services/ai.service').generateInterviewReport;






const PORT = process.env.PORT || 3000;

connectDB();


generateInterviewReport({resume, selfDescription, jobDescription});
    

//  invokeGenAI();


const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

  server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the running server or set PORT in .env.`);
    process.exit(1);
  }

  throw error;
});

