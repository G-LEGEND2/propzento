import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.zoho.com",
  port: Number(process.env.SMTP_PORT || 465),
  secure: process.env.SMTP_SECURE === "true" || true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const applicantBlock = (i, a) => `
  <p><b>Applicant ${i}:</b><br/>
  ${a.firstName} ${a.lastName}<br/>
  SSN: ${a.ssn} | DOB: ${a.dob}<br/>
  Email: ${a.email} | Phone: ${a.phone}<br/>
  Current Address: ${a.currentAddress}<br/>
  Property Address: ${a.propertyAddress}<br/>
  Move-In: ${a.moveInDate} → Move-Out: ${a.moveOutDate}<br/>
  Employed: ${a.employed} — ${a.employerName} (${a.occupation})<br/>
  Monthly Income: ${a.monthlyIncome} | Annual Gross: ${a.annualGrossIncome}<br/>
  Pets: ${a.hasPets}${a.howManyPets ? " (" + a.howManyPets + ")" : ""}<br/>
  Smokes: ${a.smokes}<br/>
  Rent Payment: ${a.rentPaymentMethod}</p>
`;

export async function sendRentalAdminNotice(app) {
  if (!process.env.ADMIN_EMAIL) return;
  const applicantsHtml = (app.applicants || []).map((a, i) => applicantBlock(i + 1, a)).join("");
  await transporter.sendMail({
    from: `"${process.env.MAIL_FROM_NAME || "Propzento"}" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `New rental application – ${app.bookingRef}`,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:auto;color:#222">
        <h3 style="color:#0A1F19">New rental application</h3>
        <p><b>Reference:</b> ${app.bookingRef}</p>
        <p><b>Property:</b> ${app.listingTitle}</p>
        ${applicantsHtml}
        <hr style="border:none;border-top:1px solid #eee" />
        <p>Log in to the admin dashboard to view uploaded documents.</p>
        <p style="font-size:12px;color:#888">Propzento</p>
      </div>
    `,
  });
}

export async function sendRentalApplicantConfirmation(applicant, app) {
  if (!applicant?.email) return;
  await transporter.sendMail({
    from: `"${process.env.MAIL_FROM_NAME || "Propzento"}" <${process.env.SMTP_USER}>`,
    to: applicant.email,
    replyTo: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
    subject: `Rental application received – ${app.bookingRef}`,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:auto;color:#222;line-height:1.6">
        <h2 style="color:#0A1F19">Rental Application Received</h2>
        <p>Dear ${applicant.firstName} ${applicant.lastName},</p>

        <p>Thank you for submitting your rental application for <b>${app.listingTitle}</b> through Propzento.</p>

        <p><b>Reference Number:</b> ${app.bookingRef}</p>
        <p><b>Property Address:</b> ${applicant.propertyAddress}</p>
        <p><b>Desired Move-In Date:</b> ${applicant.moveInDate}</p>
        <p><b>Desired Move-Out Date:</b> ${applicant.moveOutDate}</p>

        <h3 style="color:#0A1F19">What Happens Next?</h3>
        <p>Our property management team will review your application and the documents you submitted.</p>
        <p>If your application meets our current rental requirements, a representative will contact you by email or phone with the next steps regarding approval, lease signing, and move-in arrangements.</p>

        <p><b>Please note:</b> Submitting an application does not guarantee approval. Only selected applicants will be contacted for further processing.</p>

        <p>If you have any questions, feel free to reply to this email.</p>

        <p>Kind regards,<br/>
        <b>Property Management Team</b><br/>
        Propzento</p>
      </div>
    `,
  });
}
