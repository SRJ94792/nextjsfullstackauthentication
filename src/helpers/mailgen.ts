// Generate plain text email
export function generateEmailText({
  username,
  intro,
  buttonText,
  buttonLink,
  outro,
}: {
  username: string;
  intro: string;
  buttonText: string;
  buttonLink: string;
  outro: string;
}): string {
  return `
Hello ${username},

${intro}

${buttonText}: ${buttonLink}

${outro}

---
© 2024 Task Manager. All rights reserved.

If you're having trouble with the link above, copy and paste this URL into your browser:
${buttonLink}
  `.trim();
}

// Generate HTML email template
export function generateEmailHtml({
  username,
  intro,
  buttonText,
  buttonLink,
  buttonColor = "#1aaaaa",
  outro,
}: {
  username: string;
  intro: string;
  buttonText: string;
  buttonLink: string;
  buttonColor?: string;
  outro: string;
}): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background-color: ${buttonColor}; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px;">NextAuth</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 22px;">Hello ${username},</h2>
              <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.6;">${intro}</p>
              
              <!-- Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${buttonLink}" style="display: inline-block; padding: 14px 40px; background-color: ${buttonColor}; color: #ffffff; text-decoration: none; border-radius: 5px; font-size: 16px; font-weight: bold;">${buttonText}</a>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 30px 0 0 0; color: #666666; font-size: 14px; line-height: 1.6;">${outro}</p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f8f8; padding: 20px 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="margin: 0; color: #999999; font-size: 12px;">© 2024 Task Manager. All rights reserved.</p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">
                If the button doesn't work, copy and paste this link:<br>
                <a href="${buttonLink}" style="color: ${buttonColor}; text-decoration: none;">${buttonLink}</a>
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

// Email verification template
export function verificationEmail({
  username,
  verificationUrl,
}: {
  username: string;
  verificationUrl: string;
}) {
  const emailData = {
    username,
    intro: "Welcome to our App! We're happy to have you on board.",
    buttonText: "Verify your email",
    buttonLink: verificationUrl,
    buttonColor: "#1aaaaa",
    outro:
      "Need help, or have questions? Just reply to this email, we'd love to help!",
  };

  return {
    html: generateEmailHtml(emailData),
    text: generateEmailText(emailData),
  };
}

// Password reset template
export function passwordResetEmail({
  username,
  resetUrl,
}: {
  username: string;
  resetUrl: string;
}) {
  const emailData = {
    username,
    intro:
      "You have requested to reset your password. Click the button below to proceed.",
    buttonText: "Reset Password",
    buttonLink: resetUrl,
    buttonColor: "#DC4D2F",
    outro: "If you did not request a password reset, please ignore this email.",
  };

  return {
    html: generateEmailHtml(emailData),
    text: generateEmailText(emailData),
  };
}

// Welcome email template
export function welcomeEmail({ username }: { username: string }) {
  const emailData = {
    username,
    intro:
      "Your email has been verified successfully! Welcome to Task Manager.",
    buttonText: "Go to Dashboard",
    buttonLink: `${process.env.DOMAIN}/dashboard`,
    buttonColor: "#1aaaaa",
    outro: "Thank you for joining us! We're excited to have you on board.",
  };

  return {
    html: generateEmailHtml(emailData),
    text: generateEmailText(emailData),
  };
}
