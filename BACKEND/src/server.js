// require("dotenv").config();
// const connectDB = require('./config/db'); 
// const app = require('./app');
// const invokeGenAI = require('./services/ai.service').invokeGenAI;

// const{resume, selfDescription, jobDescription} = require('./services/ai.service'); 
// const generateInterviewReport = require('./services/ai.service').generateInterviewReport;






// const PORT = process.env.PORT || 3000;

// connectDB();


// generateInterviewReport({resume, selfDescription, jobDescription});
    

// //  invokeGenAI();


// const server = app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

//   server.on("error", (error) => {
//   if (error.code === "EADDRINUSE") {
//     console.error(`Port ${PORT} is already in use. Stop the running server or set PORT in .env.`);
//     process.exit(1);
//   }

//   throw error;
// });



require("dotenv").config();

const connectDB = require("./config/db");
const app = require("./app");


const PORT = process.env.PORT || 3000;

// Connect MongoDB
connectDB();

// Generate Interview Report
// generateInterviewReport({
//   resume,
//   selfDescription,
//   jobDescription,
// })
//   .then((report) => {
//     console.log("=================================");
//     console.log("INTERVIEW REPORT GENERATED");
//     console.log("=================================");

//     console.dir(report, {
//       depth: null,
//     });
//   })
//   .catch((error) => {
//     console.error("Failed to generate interview report:");
//     console.error(error);
//   });

// Start Server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the running server or change PORT in .env.`
    );

    process.exit(1);
  }

  throw error;  
  
});

