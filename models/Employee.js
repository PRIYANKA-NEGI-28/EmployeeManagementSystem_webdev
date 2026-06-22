// Create Employee Schema

const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({

    employeeName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    department:{
        type:String,
        required:true
    },

    salary:{
        type:Number,
        required:true
    },

    experience:{
        type:Number,
        required:true
    }

});

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;

// why module.exports?
// In our earlier project, everything was inside app.js, so you didn't need to export anything.
// Now we're following the MVC pattern. This model is in a separate file, so we export it

// Later, in another file, we'll use:
// const Employee = require("../models/Employee");
// This lets us access the model from anywhere in the project.