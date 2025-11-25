const Project = require("../models/project");

// ---------------- CREATE PROJECT ----------------
exports.createProject = async (req, res) => {
  try {
    const { title, description, category, tags, budget, deadline } = req.body;

    if (!title || !description) {
      return res.status(400).json({ msg: "Title & description required" });
    }

    const project = await Project.create({
      title,
      description,
      category,
      tags,
      budget,
      deadline,
      createdBy: req.user.id, // set from auth middleware
    });

    res.status(201).json({ msg: "Project created", project });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ---------------- GET ALL PROJECTS ----------------
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate("createdBy", "name");

    res.json({ projects });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ---------------- GET SINGLE PROJECT ----------------
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }

    res.json({ project });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ---------------- ASSIGN FREELANCER ----------------
exports.assignFreelancer = async (req, res) => {
  try {
    const { freelancerId } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }

    project.assignedTo = freelancerId;
    project.status = "in-progress";

    await project.save();

    res.json({ msg: "Freelancer assigned", project });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ---------------- UPDATE PROJECT STATUS ----------------
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }

    project.status = status;
    await project.save();

    res.json({ msg: "Status updated", project });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};
