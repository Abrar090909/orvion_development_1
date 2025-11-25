// models/Project.js
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },

//   category: String,
//   tags: [String],

  // Client who created job OR freelancer who created gig
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  // If client hires freelancer
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },

  budget: {
    min: Number,
    max: Number,
    fixed: Number, // useful for fixed price projects
  },

  status: {
    type: String,
    enum: ["open", "in-progress", "completed", "cancelled"],
    default: "open",
  },

//   attachments: [String], // S3 URLs

  deadline: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Project", projectSchema, 'projects');
