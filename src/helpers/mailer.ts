import Mailgen from "mailgen";
import User from "@/models/usermodel.js";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import { verificationEmail } from "@/helpers/mailgen";

const sendEmail = async (options: any) => {
  try {
    const { html: emailHtml, text: emailTextual } = verificationEmail({
      username: options.username,
      verificationUrl: options.url,
    });

    // const emailHtml = mailGenerator.generate(options.mailgenContent);
    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_SMTP_HOST,
      port: Number(process.env.MAILTRAP_SMTP_PORT),
      auth: {
        user: process.env.MAILTRAP_SMTP_USER,
        pass: process.env.MAILTRAP_SMTP_PASS,
      },
    });

    const mail = {
      from: "mail.taskmanager@tm.com",
      to: options.email,
      subject: options.subject,
      text: emailTextual,
      html: emailHtml,
    };

    await transporter.sendMail(mail);
  } catch (error) {
    console.error(
      "Email service failed siliently. Make sure you have provided you Mailtrap credentials in the .env file!"
    );
    console.error("Error:", error);
  }
};

const emailVerificationMailgenContent = (
  username: any,
  verificationUrl: any
) => {
  return {
    body: {
      name: username,
      intro: "Welcom to our App! we're happy to have you on board.",
      action: {
        instructions:
          "To verify your email please click on the following button",
        button: {
          color: "#1aaaaa",
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help! ",
    },
  };
};

const forgotPasswordMailgenContent = (username: any, passwordRestUrl: any) => {
  return {
    body: {
      name: username,
      intro: "Welcom to our App! we're happy to have you on board.",
      action: {
        instructions: "To forgot password press the following button",
        button: {
          color: "#1aaaaa",
          text: "Verify your email",
          link: passwordRestUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help! ",
    },
  };
};

export {
  emailVerificationMailgenContent,
  forgotPasswordMailgenContent,
  sendEmail,
};
