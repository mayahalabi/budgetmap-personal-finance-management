import nodemailer from "nodemailer";

/**
 * Sends an email using Gmail + Nodemailer.
 *
 * @param {Object} options
 * @param {string} options.to      Recipient
 * @param {string} options.subject Email subject
 * @param {string} options.text    Plain text body
 * @param {string} options.html    HTML body
 *
 * @returns {boolean} true if sent, false if failed
 */

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"BudgetMap" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    return true;
  } catch (err) {
    console.error("EMAIL ERROR:", err);
    return false;
  }
};
