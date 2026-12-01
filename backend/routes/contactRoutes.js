const express = require("express");
const sendEmail = require("../utils/sendEmail");

const router = express.Router();

router.post("/", async (req, res) => {
    const { name, email, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
        return res.status(400).json({ message: "Name, email and message are required" });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return res.status(503).json({ message: "Contact email is not configured" });
    }

    await sendEmail(
        process.env.EMAIL_USER,
        `BuyNest contact message from ${name.trim()}`,
        `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`
    );
    return res.status(200).json({ success: true, message: "Message sent successfully" });
});

module.exports = router;
