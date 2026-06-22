const express = require("express");
const app = express();
require("./config/db");
app.use(express.static("public"));

const employeeRoutes = require("./routes/employeeRoutes");

// Middleware
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set("view engine", "ejs");

// Routes
app.use("/employees", employeeRoutes);

// Home route
app.get("/", (req, res) => {
    res.render("index");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});