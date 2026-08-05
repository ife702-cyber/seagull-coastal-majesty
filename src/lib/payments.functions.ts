import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { registrationSchema } from "@/lib/registration-schema";

const checkoutSchema = z.object({
  provider: z.enum(["paystack", "flutterwave"]),
  amount_usd: z.union([z.literal(100), z.literal(50)]),
  registration: registrationSchema,
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

function originFrom(request: Request) {
  const url = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const proto = request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  return forwardedHost ? `${proto}://${forwardedHost}` : url.origin;
}

export const startMembershipCheckout = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => checkoutSchema.parse(data))
  .handler(async ({ data }) => {
    const {
      getUsdToNgnRate,
      makeReference,
      initPaystack,
      initFlutterwave,
    } = await import("@/lib/payments.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const r = data.registration;

    const { data: inserted, error: insertError } = await supabaseAdmin
      .from("registrations")
      .insert({
        full_name: r.full_name,
        email: r.email,
        phone: r.phone,
        gender: r.gender,
        date_of_birth: r.date_of_birth,
        address: r.address || null,
        city: r.city || null,
        country: r.country || null,
        participation_role: r.participation_role,
        tier: r.tier ?? null,
        costume_size: r.costume_size ?? null,
        emergency_contact_name: r.emergency_contact_name,
        emergency_contact_phone: r.emergency_contact_phone,
        emergency_contact_relationship: r.emergency_contact_relationship || null,
        notes: r.notes || null,
      })
      .select("id")
      .single();

    if (insertError || !inserted) {
      console.error("Registration insert failed", insertError);
      throw new Error("We couldn't save your registration. Please try again in a moment.");
    }

    const rate = await getUsdToNgnRate();
    const amountNgn = Math.round(data.amount_usd * rate);
    const reference = makeReference(data.provider);
    const origin = originFrom(getRequest());
    const callbackUrl = `${origin}/join?reference=${encodeURIComponent(reference)}`;

    const { error: payError } = await supabaseAdmin.from("payments").insert({
      registration_id: inserted.id,
      provider: data.provider,
      reference,
      email: r.email,
      tier: r.tier ?? null,
      amount_ngn: amountNgn,
      amount_usd: data.amount_usd,
      status: "pending",
    });
    if (payError) {
      console.error("Payment record insert failed", payError);
      throw new Error("We couldn't start your payment. Please try again in a moment.");
    }

    const metadata = {
      registration_id: inserted.id,
      tier: r.tier ?? "",
      full_name: r.full_name,
    };

    const checkoutUrl =
      data.provider === "paystack"
        ? await initPaystack({ email: r.email, amountNgn, reference, callbackUrl, metadata })
        : await initFlutterwave({
            email: r.email,
            name: r.full_name,
            phone: r.phone,
            amountNgn,
            reference,
            callbackUrl,
            metadata,
          });

    return { reference, amountNgn, checkoutUrl, registrationId: inserted.id as string };
  });

export const getPaymentStatus = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ reference: z.string().min(6).max(120) }).parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { verifyPaystackTransaction, verifyFlutterwaveTransaction } = await import("@/lib/payments.server");

    const { data: payment } = await supabaseAdmin
      .from("payments")
      .select("id, provider, status, amount_ngn, tier, registration_id, provider_reference")
      .eq("reference", data.reference)
      .maybeSingle();

    if (!payment) return { status: "unknown" as const, amountNgn: 0, tier: null as string | null };

    let status = payment.status as string;

    if (status === "pending") {
      try {
        if (payment.provider === "paystack") {
          const verified = await verifyPaystackTransaction(data.reference);
          if (verified?.data?.status === "success") status = "paid";
          else if (verified?.data?.status === "failed") status = "failed";
        } else if (payment.provider_reference) {
          const verified = await verifyFlutterwaveTransaction(payment.provider_reference);
          if (verified?.data?.status === "successful") status = "paid";
          else if (verified?.data?.status === "failed") status = "failed";
        }
      } catch (err) {
        console.error("Verification error", err);
      }

      if (status !== payment.status) {
        await supabaseAdmin.from("payments").update({ status }).eq("id", payment.id);
        if (status === "paid" && payment.registration_id) {
          await supabaseAdmin
            .from("registrations")
            .update({ payment_status: "paid", status: "confirmed" })
            .eq("id", payment.registration_id);
        }
        if (status === "paid" && payment.registration_id) {
          const { sendRegistrationConfirmation } = await import("@/lib/engagement.server");
          await sendRegistrationConfirmation(payment.registration_id, { reference: data.reference });
        }
      }
    }

    return {
      status: status as "pending" | "paid" | "failed" | "abandoned" | "unknown",
      amountNgn: Number(payment.amount_ngn),
      tier: payment.tier as string | null,
    };
  });
