const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("../models/payment");
const Project = require("../models/project");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});


// -------------------- CREATE ORDER (CLIENT PAYS) --------------------
exports.createOrder = async (req, res) => {
  try {
    const { projectId, amount, clientId, freelancerId } = req.body;

    if (!projectId || !amount) {
      return res.status(400).json({ msg: "Project ID & amount required" });
    }

    // 1. Create razorpay order
   const order = await razorpay.orders.create({
  amount: amount * 100,
  currency: "INR",
  receipt: "rcpt_" + Date.now()
});


    // ---- SKIPPING VERIFICATION ----
    // Save instantly in DB as "completed"

    const platformFee = amount * 0.10;
    const freelancerReceives = amount - platformFee;

    const payment = await Payment.create({
      projectId,
      clientId,
      freelancerId,
      amount,
      platformFee,
      freelancerReceives,
    //   status: "completed",     // <-- for dev purposes
    //   paymentMethod: "razorpay",
      transactionId: order.id  // using orderID as temporary transaction
    });

    res.json({
      msg: "Order created & saved (DEV MODE)",
      orderId: order.id,
      payment
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// -------------------- VERIFY PAYMENT (RAZORPAY CALLBACK) --------------------
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      projectId,
      clientId,
      freelancerId,
      amount
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ msg: "Invalid signature" });
    }

    // PLATFORM COMMISSION (10%)
    const platformFee = amount * 0.10;
    const freelancerReceives = amount - platformFee;

    // Save payment in DB
    const payment = await Payment.create({
      projectId,
      clientId,
      freelancerId,
      amount,
      platformFee,
      freelancerReceives,
      status: "escrow",   // money locked until project completion
      paymentMethod: "razorpay",
      transactionId: razorpay_payment_id
    });

    // Update project
    await Project.findByIdAndUpdate(projectId, { status: "in-progress" });

    res.json({
      msg: "Payment verified & stored",
      payment
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};



// -------------------- RELEASE PAYMENT (ESCROW -> FREELANCER) --------------------
exports.releasePayment = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      return res.status(404).json({ msg: "Payment not found" });
    }

    if (payment.status !== "escrow") {
      return res.status(400).json({ msg: "Payment already released" });
    }

    payment.status = "released";
    await payment.save();

    res.json({
      msg: "Payment released to freelancer",
      payment
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};
