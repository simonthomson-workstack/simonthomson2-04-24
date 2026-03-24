import nodemailer from "nodemailer";

export function createEmailTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export function canSendEmail(): boolean {
  return !!(process.env.SMTP_USER && process.env.SMTP_PASS);
}
