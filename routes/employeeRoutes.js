const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// Show all employees
router.get("/", async (req, res) => {
    const employees = await Employee.find();
    res.render("employees/list", { employees });
});

// Show add form
router.get("/add", (req, res) => {
    res.render("employees/add");
});

// Add employee
router.post("/add", async (req, res) => {
    await Employee.create(req.body);
    res.redirect("/employees");
});

// Show edit form
router.get("/edit/:id", async (req, res) => {
    const employee = await Employee.findById(req.params.id);
    res.render("employees/edit", { employee });
});

// Update employee
router.post("/update/:id", async (req, res) => {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/employees");
});

// Delete employee
router.get("/delete/:id", async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.redirect("/employees");
});

module.exports = router;