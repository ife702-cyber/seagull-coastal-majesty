import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { sendTemplateEmail } from "@/lib/email-templates/send-email";
import type {
  ContactMessageInput,
  NewsletterInput,
  VoteNotifyInput,
} from "@/lib/engagement-schema";

const TEAM_EMAIL = "info@seagullband.org";

function wat(iso: string) {
  return `${new Date(iso).toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  })} (WAT)`;
}

/** Sends one template and reports the outcome without throwing. */
async function trySend(
  templateName: string,
  to: string,
  templateData: Record<string, unknown>,
  idempotencyKey: string,
  replyTo?: string,
): Promise<string> {
  try {
    const result = await sendTemplateEmail(templateName, to, {
      templateData,
      idempotencyKey,
      replyTo,
    });
    return result.sent ? "sent" : result.reason;
  } catch (err) {
    console.error(`Email failed [${templateName}]`, err);
    return "failed";
  }
}

export async function subscribeNewsletterImpl(data: NewsletterInput) {
  const email = data.email.toLowerCase();

  const { data: existing } = await supabaseAdmin
    .from("newsletter_subscribers")
    .select("id, welcome_email_status")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    if (existing.welcome_email_status === "sent") return { alreadySubscribed: true };
    const status = await trySend(
      "newsletter-welcome",
      email,
      { email },
      `newsletter-welcome-${existing.id}`,
      TEAM_EMAIL,
    );
    await supabaseAdmin
      .from("newsletter_subscribers")
      .update({ welcome_email_status: status })
      .eq("id", existing.id);
    return { alreadySubscribed: true };
  }

  const { data: row, error } = await supabaseAdmin
    .from("newsletter_subscribers")
    .insert({ email, source: data.source || "website" })
    .select("id")
    .single();

  if (error || !row) {
    console.error("Newsletter subscribe failed", error);
    throw new Error("We could not add you to the list. Please try again.");
  }

  const status = await trySend(
    "newsletter-welcome",
    email,
    { email },
    `newsletter-welcome-${row.id}`,
    TEAM_EMAIL,
  );
  await supabaseAdmin
    .from("newsletter_subscribers")
    .update({ welcome_email_status: status })
    .eq("id", row.id);

  return { alreadySubscribed: false };
}

export async function joinVoteNotifyImpl(data: VoteNotifyInput) {
  const email = data.email.toLowerCase();
  const fullName = data.full_name?.trim() || null;

  const { data: existing } = await supabaseAdmin
    .from("vote_notify_signups")
    .select("id, confirmation_email_status")
    .ilike("email", email)
    .maybeSingle();

  let id = existing?.id;
  if (!id) {
    const { data: row, error } = await supabaseAdmin
      .from("vote_notify_signups")
      .insert({ email, full_name: fullName })
      .select("id")
      .single();
    if (error || !row) {
      console.error("Vote notify signup failed", error);
      throw new Error("We could not add you to the list. Please try again.");
    }
    id = row.id;
  } else if (existing?.confirmation_email_status === "sent") {
    return { alreadyJoined: true };
  }

  const status = await trySend(
    "vote-notify-confirmation",
    email,
    { name: fullName ?? "" },
    `vote-notify-${id}`,
    TEAM_EMAIL,
  );
  await supabaseAdmin
    .from("vote_notify_signups")
    .update({ confirmation_email_status: status })
    .eq("id", id);

  return { alreadyJoined: Boolean(existing) };
}

export async function submitContactImpl(data: ContactMessageInput) {
  const { data: row, error } = await supabaseAdmin
    .from("contact_messages")
    .insert({
      enquiry_type: data.enquiry_type,
      name: data.name,
      email: data.email,
      organisation: data.organisation || null,
      subject: data.subject || null,
      message: data.message,
    })
    .select("id, created_at")
    .single();

  if (error || !row) {
    console.error("Contact message failed to save", error);
    throw new Error("We could not send your message. Please try again.");
  }

  const templateData = {
    name: data.name,
    email: data.email,
    organisation: data.organisation || "",
    subject: data.subject || "",
    message: data.message,
    enquiryType:
      data.enquiry_type.charAt(0).toUpperCase() + data.enquiry_type.slice(1),
    submittedAt: wat(row.created_at),
  };

  const applicantStatus = await trySend(
    "contact-confirmation",
    data.email,
    templateData,
    `contact-confirmation-${row.id}`,
    TEAM_EMAIL,
  );
  const notifyStatus = await trySend(
    "contact-notification",
    TEAM_EMAIL,
    templateData,
    `contact-notification-${row.id}`,
    data.email,
  );

  await supabaseAdmin
    .from("contact_messages")
    .update({
      applicant_email_status: applicantStatus,
      notify_email_status: notifyStatus,
    })
    .eq("id", row.id);

  return { id: row.id };
}

/**
 * Confirms a paid registration by email. Safe to call from every payment
 * confirmation path: it only sends once per registration.
 */
export async function sendRegistrationConfirmation(
  registrationId: string,
  payment?: { reference?: string | null; amount_usd?: number | null },
) {
  const { data: reg } = await supabaseAdmin
    .from("registrations")
    .select("id, full_name, email, tier, confirmation_email_status")
    .eq("id", registrationId)
    .maybeSingle();

  if (!reg || reg.confirmation_email_status === "sent") return;

  const status = await trySend(
    "registration-confirmation",
    reg.email,
    {
      name: reg.full_name,
      tier: reg.tier || "Membership",
      amount: payment?.amount_usd ? `$${payment.amount_usd}` : "",
      reference: payment?.reference || "",
    },
    `registration-confirmation-${reg.id}`,
    TEAM_EMAIL,
  );

  await supabaseAdmin
    .from("registrations")
    .update({ confirmation_email_status: status })
    .eq("id", reg.id);
}
