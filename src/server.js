require("dotenv").config();

const connectDB = require('./config/db'); 
const app = require('./app');

connectDB();

app.listen(4000, () => {
  console.log(`Server is running on port 4000`);
});

