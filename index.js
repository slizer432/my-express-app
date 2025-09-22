// Import and configure dotenv
require("dotenv").config();

// Import JS Express
const express = require("express");

// Instantiate Express
const app = express();
const port = 3000;
app.use(express.json());

const pool = require("./config/db");
const userRoutes = require("./features/users/users.route");

// Define  route based on features
app.use("/users", userRoutes);

// Start the server
app.listen(port, () => {
  console.log("Server is running on http://localhost:" + port);
});
