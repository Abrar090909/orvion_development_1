// routes/projectRoutes.js
const express = require("express");
const router = express.Router();
const {
  createProject,
  getAllProjects,
  getProjectById,
  assignFreelancer,
  updateStatus
} = require("../controllers/projectController");

const auth = require("../middleware/auth"); // JWT middleware

router.post("/create", auth, createProject);
router.get("/", getAllProjects);
router.get("/:id", getProjectById);
router.put("/assign/:id", auth, assignFreelancer);
router.put("/status/:id", auth, updateStatus);

module.exports = router;
