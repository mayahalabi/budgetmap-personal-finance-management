import express from "express";
import nodemailer from "nodemailer";

/**
 * Handles incoming contact form messages.
 *
 * Validates user input, sends an email using Nodemailer,
 * and returns success or error responses.
 */

export const contactRoutes = express.Router();

/**
 * Sends a contact message via email.
 *
 * @route POST /contact
 */
contactRoutes.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "All fields are required." });
  }

  try {

    // Configure Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: email,
      to: process.env.EMAIL_USER, 
      subject: `📩 New Contact Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Message sent successfully!" });
    
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ success: false, error: "Failed to send message." });
  }
});
