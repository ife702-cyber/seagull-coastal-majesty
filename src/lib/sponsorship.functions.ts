import { createServerFn } from "@tanstack/react-start";
import { sponsorshipInquirySchema } from "./sponsorship-schema";

export const submitSponsorshipInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => sponsorshipInquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");

    const { data: row, error } = await supabaseAdmin
      .from("sponsorship_inquiries")
      .insert({
        name: data.name,
        company: data.company,
        email: data.email,
        tier: data.tier,
        message: data.message || null,
      })
      .select("id, created_at")
      .single();

    if (error || !row) {
      console.error("Failed to save sponsorship inquiry", error);
      throw new Error("We could not save your request. Please try again.");
    }

    const submittedAt = new Date(row.created_at).toLocaleString("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Africa/Lagos",
    });

    const templateData = {
      name: data.name,
      company: data.company,
      email: data.email,
      tier: data.tier,
      message: data.message || "",
      submittedAt: `${submittedAt} (WAT)`,
      inquiryId: row.id,
    };

    let applicantStatus = "sent";
    let notifyStatus = "sent";
    const errors: string[] = [];

    // Applicant confirmation. A failure here must not block the team notification.
    try {
      const result = await sendTemplateEmail("sponsorship-confirmation", data.email, {
        templateData,
        idempotencyKey: `sponsorship-confirmation-${row.id}`,
        replyTo: "info@seagullband.org",
      });
      if (!result.sent) applicantStatus = result.reason;
    } catch (err) {
      applicantStatus = "failed";
      errors.push(`applicant: ${err instanceof Error ? err.message : String(err)}`);
      console.error("Sponsorship confirmation email failed", { inquiryId: row.id, err });
    }

    // Team notification to info@seagullband.org (fixed recipient on the template).
    try {
      const result = await sendTemplateEmail("sponsorship-notification", "info@seagullband.org", {
        templateData,
        idempotencyKey: `sponsorship-notification-${row.id}`,
        replyTo: data.email,
      });
      if (!result.sent) notifyStatus = result.reason;
    } catch (err) {
      notifyStatus = "failed";
      errors.push(`notification: ${err instanceof Error ? err.message : String(err)}`);
      console.error("Sponsorship notification email failed", { inquiryId: row.id, err });
    }

    await supabaseAdmin
      .from("sponsorship_inquiries")
      .update({
        applicant_email_status: applicantStatus,
        notify_email_status: notifyStatus,
        email_error: errors.length ? errors.join(" | ") : null,
      })
      .eq("id", row.id);

    return { id: row.id, applicantStatus, notifyStatus };
  });
