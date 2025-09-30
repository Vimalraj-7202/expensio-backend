import nodemailer from 'nodemailer';

const transporter=nodemailer.createTransport({
    host:process.env.SMTP_HOST||'smtp.gmail.com',
    port:process.env.SMTP_PORT||465,
    secure:true,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PASS

    }
})

//send email function
export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Expense App" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log("Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};