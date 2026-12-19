import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.zoho.com",
  port: Number(process.env.SMTP_PORT || 465),
  secure: process.env.SMTP_SECURE === "true" || true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export async function sendCareerSubmissionNotice(app) {
  if (!process.env.ADMIN_EMAIL) return;
  await transporter.sendMail({
    from: `"${process.env.MAIL_FROM_NAME || "Propzento"}" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `New career application – ${app.firstName} ${app.lastName}`,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:auto;color:#222">
        <h3 style="color:#0A1F19">New career application</h3>
        <p><b>Name:</b> ${app.firstName} ${app.middleName || ""} ${app.lastName}</p>
        <p><b>Role:</b> ${app.roleApplyingFor}</p>
        <p><b>Email:</b> ${app.email}</p>
        <p><b>Phone:</b> ${app.phone}</p>
        <p><b>Address:</b> ${app.address}</p>
        <p><b>Date of Birth:</b> ${app.dateOfBirth}</p>
        <p><b>Current Employment:</b> ${app.currentEmployment}</p>
        <p><b>Criminal Record:</b> ${app.criminalRecord}${app.criminalRecordExplanation ? " — " + app.criminalRecordExplanation : ""}</p>
        <p><b>Permission to Work in US:</b> ${app.workPermissionUS}</p>
        <p><b>Felony Conviction:</b> ${app.felonyConviction}${app.felonyExplanation ? " — " + app.felonyExplanation : ""}</p>
        <p><b>Can Start:</b> ${app.startAvailability}</p>
        <hr style="border:none;border-top:1px solid #eee" />
        <p>Log in to the admin dashboard to review the uploaded ID images.</p>
        <p style="font-size:12px;color:#888">Propzento</p>
      </div>
    `,
  });
}

export async function sendCareerApplicantConfirmation(email) {
  if (!email) return;

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:auto;color:#222;line-height:1.6">
    <p>Dear Applicant,</p>
    <p>Thank you for submitting your application with Propzento.</p>
    <p>We appreciate your interest and taking the time to complete our application process.</p>

    <h3 style="color:#0A1F19">What Happens Next?</h3>
    <p>Your application has been successfully received and will be forwarded to our recruitment team for review.</p>
    <p>Our recruitment process is fast and effective and involves the following stages:</p>

    <p><b>1. Application Review</b><br/>
    Our recruitment team will review the information you provided.</p>

    <p><b>2. Shortlisting</b><br/>
    Applicants whose profiles meet our current recruitment requirements will be shortlisted and contacted via email.</p>

    <p><b>3. Training and Onboarding</b><br/>
    Successful candidates will receive further information regarding the onboarding process and training arrangements.</p>

    <p>Please monitor your email inbox (including spam/junk) for recruitment updates.</p>

    <p>Please understand that submitting an application does not automatically guarantee an interview or employment. Only candidates selected to proceed will receive further communication from our recruitment team.</p>

    <p>We appreciate your interest in Propzento and look forward to reviewing your application.</p>

    <p>Kind regards,<br/>
    <b>Recruitment &amp; Human Resources Department</b><br/>
    Propzento</p>
  </div>`;

  await transporter.sendMail({
    from: `"${process.env.MAIL_FROM_NAME || "Propzento"}" <${process.env.SMTP_USER}>`,
    to: email,
    replyTo: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
    subject: "Your Application Has Been Received – Propzento",
    html,
  });
}
