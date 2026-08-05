import { createFileRoute } from "@tanstack/react-router";
import { timingSafeEqual } from "crypto";

export const Route = createFileRoute("/api/public/webhooks/flutterwave")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secretHash = process.env["FLUTTERWAVE_WEBHOOK_HASH"];
        if (!secretHash) return new Response("Not configured", { status: 503 });

        const provided = request.headers.get("verif-hash") ?? "";
        const a = Buffer.from(provided);
        const b = Buffer.from(secretHash);
        if (a.length !== b.length || !timingSafeEqual(a, b)) {
          return new Response("Invalid signature", { status: 401 });
        }

        const body = await request.text();
        const event = JSON.parse(body) as {
          event?: string;
          data?: { tx_ref?: string; id?: number; status?: string; amount?: number; currency?: string };
        };

        const reference = event.data?.tx_ref;
        if (!reference) return new Response("ok");

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { verifyFlutterwaveTransaction } = await import("@/lib/payments.server");

        const { data: payment } = await supabaseAdmin
          .from("payments")
          .select("id, registration_id, amount_ngn")
          .eq("reference", reference)
          .maybeSingle();
        if (!payment) return new Response("ok");

        // Re-verify with Flutterwave before trusting the payload.
        let paid = false;
        if (event.data?.id) {
          const verified = await verifyFlutterwaveTransaction(String(event.data.id));
          paid =
            verified?.data?.status === "successful" &&
            verified?.data?.tx_ref === reference &&
            Number(verified?.data?.amount ?? 0) >= Number(payment.amount_ngn);
        }

        await supabaseAdmin
          .from("payments")
          .update({
            status: paid ? "paid" : "failed",
            provider_reference: event.data?.id ? String(event.data.id) : null,
            raw: JSON.parse(body),
          })
          .eq("id", payment.id);

        if (paid && payment.registration_id) {
          await supabaseAdmin
            .from("registrations")
            .update({ payment_status: "paid", status: "confirmed" })
            .eq("id", payment.registration_id);
        }

        if (paid && payment.registration_id) {
          const { sendRegistrationConfirmation } = await import("@/lib/engagement.server");
          await sendRegistrationConfirmation(payment.registration_id, { reference });
        }

        return new Response("ok");
      },
    },
  },
});
