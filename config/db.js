// Connect MongoDB

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/employeeDB")
.then(() => {
    console.log("MongoDB Connected...");
})
.catch((err) => {
    console.log(err);
});

// mongoose.connect() --- connects your project to MongoDB.
// employeeDB-- is the database name. 
// If it doesn't exist, MongoDB will create it automatically 
// when you insert the first document.


