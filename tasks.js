const express = require("express");
const router = express.Router();

// Temporary array (acts like a database)
let tasks = [
    {
        id: 1,
        title: "Complete Assignment",
        description: "Finish Node API Assignment",
        status: "Pending"
    }
];

let nextId = 2;


router.get("/", (req, res) => {
    res.status(200).json(tasks);
});

router.get("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
});


router.post("/", (req, res) => {

    const { title, description, status } = req.body;

    const newTask = {
        id: nextId++,
        title,
        description,
        status
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task Created Successfully",
        task: newTask
    });
});


router.put("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.title = req.body.title;
    task.description = req.body.description;
    task.status = req.body.status;

    res.json({
        message: "Task Updated Successfully",
        task
    });
});

// DELETE a task
router.delete("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    tasks = tasks.filter(task => task.id !== id);

    res.json({
        message: "Task Deleted Successfully"
    });
});

// PATCH - Update task status
router.patch("/:id/status", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.status = req.body.status;

    res.json({
        message: "Task Status Updated Successfully",
        task
    });
});

// Export router
module.exports = router;