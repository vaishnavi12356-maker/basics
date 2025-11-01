// // start server

// const app = require('./src/app');
// const connectDB = require('./src/db/db');

// connectDB();

// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// })
// require('dotenv').config();
// const connectDB = require('./src/db/db');

// // Call the connectDB function to establish the MongoDB connection
// connectDB();

// // Start your server
// const express = require('express');
// const app = express();

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });
require('dotenv').config();
const connectDB = require('./src/db/db');
const app = require('./src/app'); // ✅ use the exported app

// Connect to MongoDB
connectDB();

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
