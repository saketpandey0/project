import { Request, Response, NextFunction } from "express";
import nodemailer from "nodemailer";

export const sendContactEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.APP_PASSWORD,
      },
    });

    const htmlTemplate = `
      <!DOCTYPE html>
          <html>

          <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <title>New Contact Submission</title>
              <style>
                  body {
                      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
                      background-color: #f6f9fc;
                      margin: 0;
                      padding: 0;
                  }

                  .container {
                      max-width: 600px;
                      margin: 40px auto;
                      background-color: #ffffff;
                      border-radius: 16px;
                      overflow: hidden;
                      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
                  }

                  .header {
                      background: linear-gradient(135deg, #000000, #333333);
                      color: #ffffff;
                      padding: 28px 40px;
                      text-align: center;
                  }

                  .header h1 {
                      margin: 0;
                      font-size: 24px;
                      letter-spacing: 0.5px;
                  }

                  .content {
                      padding: 30px 40px;
                      color: #333333;
                  }

                  .content p {
                      line-height: 1.6;
                      margin-bottom: 16px;
                      font-size: 16px;
                  }

                  .content strong {
                      color: #000;
                  }

                  .footer {
                      background-color: #fafafa;
                      padding: 16px;
                      text-align: center;
                      font-size: 13px;
                      color: #888888;
                      border-top: 1px solid #eee;
                  }

                  .message-box {
                      background-color: #f9f9f9;
                      border-left: 4px solid #000;
                      padding: 16px;
                      border-radius: 8px;
                      font-style: italic;
                  }

                  .divider {
                      height: 1px;
                      background: #e6e6e6;
                      margin: 24px 0;
                  }

                  @media (max-width: 600px) {
                      .container {
                          margin: 20px;
                      }

                      .header,
                      .content {
                          padding: 20px;
                      }
                  }
              </style>
          </head>

          <body>
              <div class="container">
                  <div class="header">
                      <h1>📩 New Contact Form Submission</h1>
                  </div>
                  <div class="content">
                      <p><strong>Name:</strong> ${name}</p>
                      <p><strong>Email:</strong> ${email}</p>
                      <div class="divider"></div>
                      <p><strong>Message:</strong></p>
                      <div class="message-box">${message}</div>
                  </div>
                  <div class="footer">
                      © ${new Date().getFullYear()} Your Company. All rights reserved.<br />
                      This message was sent via your website contact form.
                  </div>
              </div>
          </body>

          </html>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USERNAME,
      to: `"${name}" <${email}>`,
      subject: `Thanks for your interest ${name}`,
      html: htmlTemplate,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Email sending failed:", error);
    next(error);
  }
};
