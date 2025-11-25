const express = require("express");
const router = express.Router();
const { createOrder, releasePayment } = require("../controllers/paymentController");
const auth = require("../middleware/auth");

router.post("/create-order", auth, createOrder);   // IMPORTANT
router.put("/release/:paymentId", auth, releasePayment);

module.exports = router;
