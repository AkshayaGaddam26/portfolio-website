const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log(err));

const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    githubLink: String
});

const Project = mongoose.model("Project", projectSchema);

app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

app.get("/add-project", async (req, res) => {

    const newProject = new Project({
        title: "Portfolio Website",
        description: "Full Stack Portfolio Project",
        githubLink: "https://github.com/"
    });

    await newProject.save();

    res.send("Project Saved in MongoDB");
});

app.get("/projects", async (req, res) => {

    const projects = await Project.find();

    res.json(projects);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});