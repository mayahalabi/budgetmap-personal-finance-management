import nodemailer from "nodemailer";

/**
 * Handles sending emails through Gmail using Nodemailer.
 * Used for goal creation, password reset, and notifications.
 */
export class EmailService {

    /**
     * Creates a reusable Gmail transporter using ENV credentials.
     */
    constructor() {

        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    /**
     * Sends an email with the given subject and content.
     *
     * @param {Object} param0
     * @param {string} param0.to - Recipient email
     * @param {string} param0.subject - Email subject
     * @param {string} [param0.html] - HTML body
     * @param {string} [param0.text] - Plain text body
     */
    async sendEmail({ to, subject, html, text }) {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
            text,
        };
        await this.transporter.sendMail(mailOptions);
    }
    
}
