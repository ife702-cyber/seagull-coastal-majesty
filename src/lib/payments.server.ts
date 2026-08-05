// Server-only payment provider helpers (Paystack + Flutterwave).

export type Provider = "paystack" | "flutterwave";

const FALLBACK_RATE = 1550;

export async function getUsdToNgnRate(): Promise<number> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) return FALLBACK_RATE;
    const json = (await res.json()) as { rates?: Record<string, number> };
    const rate = json.rates?.["NGN"];
    return typeof rate === "number" && rate > 0 ? rate : FALLBACK_RATE;
  } catch {
    return FALLBACK_RATE;
  }
}

export function makeReference(provider: Provider) {
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  return `sgb_${provider}_${Date.now()}_${rand}`;
}

export async function initPaystack(input: {
  email: string;
  amountNgn: number;
  reference: string;
  callbackUrl: string;
  metadata: Record<string, unknown>;
}): Promise<string> {
  const key = process.env["PAYSTACK_SECRET_KEY"];
  if (!key) throw new Error("Paystack is not configured yet.");
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: input.email,
      amount: Math.round(input.amountNgn * 100), // kobo
      currency: "NGN",
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: input.metadata,
    }),
  });
  const body = await res.text();
  if (!res.ok) {
    console.error(`Paystack init failed [${res.status}]: ${body}`);
    throw new Error("We could not start the Paystack checkout. Please try again.");
  }
  const json = JSON.parse(body) as { status?: boolean; message?: string; data?: { authorization_url?: string } };
  if (!json.status || !json.data?.authorization_url) {
    console.error(`Paystack init rejected: ${body}`);
    throw new Error(json.message || "Paystack could not start this payment.");
  }
  return json.data.authorization_url;
}

export async function initFlutterwave(input: {
  email: string;
  name: string;
  phone: string;
  amountNgn: number;
  reference: string;
  callbackUrl: string;
  metadata: Record<string, unknown>;
}): Promise<string> {
  const key = process.env["FLUTTERWAVE_SECRET_KEY"];
  if (!key) throw new Error("Flutterwave is not configured yet.");
  const res = await fetch("https://api.flutterwave.com/v3/payments", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tx_ref: input.reference,
      amount: Math.round(input.amountNgn),
      currency: "NGN",
      redirect_url: input.callbackUrl,
      customer: { email: input.email, name: input.name, phonenumber: input.phone },
      customizations: {
        title: "Seagull Band Membership",
        description: "Carnival Calabar 2026 membership registration",
      },
      meta: input.metadata,
    }),
  });
  const body = await res.text();
  if (!res.ok) {
    console.error(`Flutterwave init failed [${res.status}]: ${body}`);
    throw new Error("We could not start the Flutterwave checkout. Please try again.");
  }
  const json = JSON.parse(body) as { status?: string; message?: string; data?: { link?: string } };
  if (json.status !== "success" || !json.data?.link) {
    console.error(`Flutterwave init rejected: ${body}`);
    throw new Error(json.message || "Flutterwave could not start this payment.");
  }
  return json.data.link;
}

export async function verifyFlutterwaveTransaction(id: string) {
  const key = process.env["FLUTTERWAVE_SECRET_KEY"];
  if (!key) throw new Error("Flutterwave is not configured yet.");
  const res = await fetch(`https://api.flutterwave.com/v3/transactions/${encodeURIComponent(id)}/verify`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  const body = await res.text();
  if (!res.ok) {
    console.error(`Flutterwave verify failed [${res.status}]: ${body}`);
    return null;
  }
  return JSON.parse(body) as {
    status?: string;
    data?: { status?: string; tx_ref?: string; id?: number; amount?: number; currency?: string };
  };
}

export async function verifyPaystackTransaction(reference: string) {
  const key = process.env["PAYSTACK_SECRET_KEY"];
  if (!key) throw new Error("Paystack is not configured yet.");
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  const body = await res.text();
  if (!res.ok) {
    console.error(`Paystack verify failed [${res.status}]: ${body}`);
    return null;
  }
  return JSON.parse(body) as { status?: boolean; data?: { status?: string; reference?: string; id?: number } };
}
