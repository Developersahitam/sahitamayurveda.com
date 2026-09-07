import { Resend } from "resend";

const FROM_EMAIL = process.env.NOTIFICATION_FROM_EMAIL || "enquiry@sahitamayurveda.com";
const RECIPIENT_EMAIL = process.env.NOTIFICATION_RECIPIENT_EMAIL || "enquiry@sahitamayurveda.com";

function buildEmail(type, data) {
  switch (type) {
    case "contact":
      return {
        subject: "New Contact Form Enquiry",
        text: [
          `Name: ${data.name || "-"}`,
          `Email: ${data.email || "-"}`,
          data.phone ? `Phone: ${data.phone}` : null,
          "",
          "Message:",
          data.message || "-",
        ]
          .filter((line) => line !== null)
          .join("\n"),
      };

    case "consultation":
      return {
        subject: "New Consultation Request",
        text: [
          `Name: ${data.name || "-"}`,
          `Phone: ${data.phone || "-"}`,
          `Dosha Result: ${data.doshaResult || "-"}`,
          data.preferFemaleDoctor ? "Prefers a female doctor: Yes" : null,
        ]
          .filter((line) => line !== null)
          .join("\n"),
      };

    case "retreat":
      return {
        subject: "New Retreat Waitlist Signup",
        text: `Email: ${data.email || "-"}`,
      };

    case "corporate":
      return {
        subject: "New Corporate Wellness Enquiry",
        text: [
          `Company: ${data.companyName || "-"}`,
          `Contact: ${data.contactName || "-"}`,
          data.designation ? `Designation: ${data.designation}` : null,
          `Email: ${data.email || "-"}`,
          `Phone: ${data.phone || "-"}`,
          data.teamSize ? `Team size: ${data.teamSize}` : null,
          data.interest ? `Interested in: ${data.interest}` : null,
          "",
          "Message:",
          data.message || "-",
        ]
          .filter((line) => line !== null)
          .join("\n"),
      };

    default:
      return null;
  }
}

export async function POST(request) {
  try {
    const { type, data } = await request.json();
    const email = buildEmail(type, data || {});

    if (!email) {
      return Response.json(
        { success: false, error: `Unknown notification type: ${type}` },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not set — skipping email notification.");
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error: resendError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: RECIPIENT_EMAIL,
      subject: email.subject,
      text: email.text,
    });

    // The Resend SDK resolves with { data, error } instead of throwing on
    // API-level failures (e.g. an unverified sending domain) — surface that
    // explicitly or a failed send would be reported as a success.
    if (resendError) {
      throw new Error(resendError.message || "Resend API error");
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error sending notification email:", error);
    return Response.json(
      { success: false, error: error.message || "Failed to send notification email." },
      { status: 500 }
    );
  }
}
