import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "crypto";

export const Route = createFileRoute("/api/public/webhooks/paystack")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["PAYSTACK_SECRET_KEY"];
        if (!secret) return new Response("Not configured", { status: 503 });

        const body = await request.text();
        const signature = request.headers.get("x-paystack-signature") ?? "";
        const expected = createHmac("sha512", secret).update(body).digest("hex");
        const a = Buffer.from(signature);
        const b = Buffer.from(expected);
        if (a.length !== b.length || !timingSafeEqual(a, b)) {
          return new Response("Invalid signature", { status: 401 });
        }

        const event = JSON.parse(body) as {
          event?: string;
          data?: { reference?: string; id?: number; status?: string };
        };
        const reference = event.data?.reference;
        if (!reference) return new Response("ok");

        const paid = event.event === "charge.success" && event.data?.status === "success";
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const { data: payment } = await supabaseAdmin
          .from("payments")
          .select("id, registration_id")
          .eq("reference", reference)
          .maybeSingle();
        if (!payment) return new Response("ok");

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
