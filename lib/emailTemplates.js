// Plain-text email bodies for /api/send-notification and any server route
// that sends via Resend directly (e.g. /api/submit-dosha-result). Shared so
// both call sites stay in sync instead of duplicating copy.
export function buildEmail(type, data) {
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

    // Dosha-quiz submissions (source: dosha_quiz) — sent from
    // /api/submit-dosha-result, not from the callback-form "consultation"
    // path above. Includes the referenceId so the doctor's inbox IS the
    // lookup: no database access needed to see the full result, the ID is
    // just there to cross-reference against the WhatsApp message.
    case "dosha_quiz":
      return {
        subject: `Dosha Assessment Completed — ${data.referenceId || "-"}`,
        text: [
          `Reference ID: ${data.referenceId || "-"}`,
          `Name: ${data.name || "-"}`,
          `Phone: ${data.phone || "-"}`,
          `Prakriti: ${data.prakriti || "-"}${data.prakritiConfidence ? ` (${data.prakritiConfidence} confidence)` : ""}`,
          `Mental State: ${data.mentalState || "-"}`,
          `Ama Tendency: ${data.amaLevel || "-"}`,
          data.preferFemaleDoctor ? "Prefers a female doctor: Yes" : null,
          "",
          "Raw answers (question ID → answer):",
          data.rawAnswers
            ? Object.entries(data.rawAnswers)
                .map(([qId, optionId]) => `  ${qId}: ${optionId}`)
                .join("\n")
            : "  -",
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
