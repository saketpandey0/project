import { Request, Response, NextFunction } from "express";
import nodemailer from "nodemailer";

export const sendContactEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, message } = req.body;

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: false, 
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: `"${name}" <${email}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `New Contact Form Submission from ${name}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `,
        };

        await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: "Message sent successfully",
        });
    } catch (error) {
        console.error("Email sending failed:", error);
        next(error);
    }
};
