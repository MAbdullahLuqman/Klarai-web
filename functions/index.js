import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { defineSecret } from "firebase-functions/params";
import { logger } from "firebase-functions";
import { leadEmail, ownerMessage } from "./lead-email.js";

const resendApiKey = defineSecret("RESEND_API_KEY");
const from = "Klarai <leads@klarai.uk>";
const owner = "abdullah@klarai.uk";

async function sendEmail(message, idempotencyKey) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey.value()}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({ from, ...message }),
  });
  if (!response.ok) {
    logger.error("Resend rejected lead email", { status: response.status });
    throw new Error(`Resend returned ${response.status}`);
  }
}

export const notifyNewLead = onDocumentCreated({
  document: "leads/{leadId}",
  region: "europe-west2",
  secrets: [resendApiKey],
  retry: true,
}, async (event) => {
  const lead = event.data?.data();
  if (!lead) return;
  const id = event.params.leadId;
  const email = leadEmail(lead);

  await sendEmail({
    to: [owner],
    subject: "New Klarai lead",
    text: ownerMessage(lead),
    ...(email ? { reply_to: email } : {}),
  }, `klarai-lead-${id}-owner`);

  if (email) {
    const name = String(lead.name || "there").trim().slice(0, 80);
    await sendEmail({
      to: [email],
      subject: "We received your enquiry | Klarai",
      text: `Hi ${name},\n\nThanks for reaching out to Klarai. We received your details and will be in touch soon.\n\nAbdullah\nKlarai`,
      reply_to: owner,
    }, `klarai-lead-${id}-reply`);
  }
});
