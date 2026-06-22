const Employee = require("../models/Employee");

// Show all employees
const index = async (req, res) => {
    const employees = await Employee.find();
    res.render("employee/index", { employees });
};

module.exports = {
    index
};