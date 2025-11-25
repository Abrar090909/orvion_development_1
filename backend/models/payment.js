// models/Payment.js
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true,
  },

  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  freelancerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  amount: {
    type: Number,
    required: true,
  },



//   freelancerReceives: {
//     type: Number,
//     required: true,
//   },

//   status: {
//     type: String,
//     enum: ["pending", "escrow", "released", "refunded", "failed"],
//     default: "pending",
//   },

//   paymentMethod: {
//     type: String,
//     enum: ["card", "upi", "wallet", "paypal"],
//   },

  transactionId: String, // Razorpay/Stripe/PayPal ID

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payment", paymentSchema);
