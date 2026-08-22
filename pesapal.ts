// Thin client for Pesapal's API v3. Docs: developer.pesapal.com
//
// Flow: RequestToken (auth) -> RegisterIPN (one-time setup, see
// app/api/setup/register-pesapal-ipn) -> SubmitOrderRequest (per purchase,
// returns a redirect_url) -> customer pays on Pesapal's hosted page ->
// Pesapal calls back our IPN URL, which must then call
// GetTransactionStatus to find out what actually happened — the callback
// and IPN pings deliberately do NOT carry the payment status themselves,
// "for security reasons" per Pesapal's docs. That re-query using our own
// authenticated bearer token is what actually verifies the payment; nothing
// in the incoming request is trusted on its own.

const SANDBOX_BASE = "https://cybqa.pesapal.com/pesapalv3/api";
const LIVE_BASE = "https://pay.pesapal.com/v3/api";

function getBaseUrl(): string {
  return process.env.PESAPAL_ENV === "live" ? LIVE_BASE : SANDBOX_BASE;
}

async function getAccessToken(): Promise<string> {
  const consumerKey = process.env.PESAPAL_CONSUMER_KEY;
  const consumerSecret = process.env.PESAPAL_CONSUMER_SECRET;
  if (!consumerKey || !consumerSecret) {
    throw new Error("PESAPAL_CONSUMER_KEY / PESAPAL_CONSUMER_SECRET are not set.");
  }

  const res = await fetch(`${getBaseUrl()}/Auth/RequestToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ consumer_key: consumerKey, consumer_secret: consumerSecret }),
  });
  const data = await res.json();
  if (!data.token) {
    throw new Error(
      `Pesapal auth failed: ${data.error?.message ?? data.message ?? "unknown error"}`
    );
  }
  return data.token as string;
}

// One-time setup call — see app/api/setup/register-pesapal-ipn/route.ts.
// Put the returned ipn_id into PESAPAL_IPN_ID.
export async function registerPesapalIPN(
  url: string,
  notificationType: "GET" | "POST" = "POST"
): Promise<string> {
  const token = await getAccessToken();
  const res = await fetch(`${getBaseUrl()}/URLSetup/RegisterIPN`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ url, ipn_notification_type: notificationType }),
  });
  const data = await res.json();
  if (!data.ipn_id) {
    throw new Error(`Pesapal IPN registration failed: ${data.error?.message ?? "unknown error"}`);
  }
  return data.ipn_id as string;
}

export interface PesapalOrderParams {
  merchantReference: string;
  amount: number;
  currency: string;
  description: string;
  callbackUrl: string;
  email: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
}

export interface PesapalOrderResult {
  orderTrackingId: string;
  redirectUrl: string;
}

export async function submitPesapalOrder(
  params: PesapalOrderParams
): Promise<PesapalOrderResult> {
  const notificationId = process.env.PESAPAL_IPN_ID;
  if (!notificationId) {
    throw new Error(
      "PESAPAL_IPN_ID is not set. Register your IPN URL once (see README) and put the returned ipn_id in your environment variables."
    );
  }

  const token = await getAccessToken();
  const res = await fetch(`${getBaseUrl()}/Transactions/SubmitOrderRequest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      id: params.merchantReference,
      currency: params.currency,
      amount: params.amount,
      description: params.description,
      callback_url: params.callbackUrl,
      notification_id: notificationId,
      billing_address: {
        email_address: params.email,
        phone_number: params.phone ?? "",
        first_name: params.firstName ?? "",
        last_name: params.lastName ?? "",
      },
    }),
  });
  const data = await res.json();
  if (!data.redirect_url) {
    throw new Error(
      `Pesapal order submission failed: ${data.error?.message ?? "unknown error"}`
    );
  }
  return { orderTrackingId: data.order_tracking_id as string, redirectUrl: data.redirect_url as string };
}

export interface PesapalTransactionStatus {
  statusDescription: string; // "Completed" | "Failed" | "Invalid" | "Reversed" | ...
  amount: number;
  currency: string;
  merchantReference: string;
  confirmationCode: string;
}

export async function getPesapalTransactionStatus(
  orderTrackingId: string
): Promise<PesapalTransactionStatus> {
  const token = await getAccessToken();
  const res = await fetch(
    `${getBaseUrl()}/Transactions/GetTransactionStatus?orderTrackingId=${encodeURIComponent(orderTrackingId)}`,
    { headers: { Accept: "application/json", Authorization: `Bearer ${token}` } }
  );
  const data = await res.json();
  return {
    statusDescription: data.payment_status_description ?? "Unknown",
    amount: data.amount,
    currency: data.currency,
    merchantReference: data.merchant_reference,
    confirmationCode: data.confirmation_code,
  };
}
