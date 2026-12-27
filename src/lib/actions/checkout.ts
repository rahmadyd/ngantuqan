"use server";

import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  type CheckoutState,
  type DownloadState,
} from "@/lib/actions/checkout-state";
import {
  downloadRequestSchema,
  orderAccessSchema,
} from "@/lib/validations/checkout";
import {
  createOrderAccessToken,
  verifyOrderAccessToken,
} from "@/lib/orders/access";
import { checkRateLimit, rateLimitMessage } from "@/lib/rate-limit";
import { createPaymentLink } from "@/lib/payments";
import type { HostedPaymentState } from "@/lib/actions/checkout-state";
import { getDictionary } from "@/lib/i18n/server";

/**
 * Guest checkout (conflict C3, option c).
 *
 * There is no customer account, so the order number and the email address are
 * the security boundary. The customer proves the pair once; the server
 * checks it in the database and issues a short-lived signed token so the
 * order page can render server-side.
 */

const SIGNED_URL_TTL_SECONDS = 120;

function text(formData: FormData, name: string): string | undefined {
  const value = formData.get(name);
  if (value === null) return undefined;
  if (typeof value !== "string") return undefined;
  return value;
}

function fieldErrorsFrom(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

/**
 * Gives the customer another way to pay an order that was never paid.
 *
 * The customer comes back from the provider's page having closed the tab;
 * this creates a fresh checkout address for them.
 */
export async function startHostedPayment(
  _prev: HostedPaymentState,
  formData: FormData,
): Promise<HostedPaymentState> {
  const t = await getDictionary();
  const orderNumber = text(formData, "order_number");
  const access = orderNumber && verifyOrderAccessToken(text(formData, "token"), orderNumber);

  if (!orderNumber || !access) {
    return {
      status: "error",
      message: t.actions.orderNotFound,
    };
  }

  const url = await createPaymentLink(orderNumber, access.email).catch((error) => {
    console.error("[checkout] payment retry failed:", error);
    return null;
  });

  if (!url) {
    return {
      status: "error",
      message: t.actions.orderCannotBePaid,
    };
  }

  return { status: "idle", message: "", url };
}

/* ------------------------------------------------------------------ */
/* Come back to an order                                               */
/* ------------------------------------------------------------------ */

export async function verifyOrderAccess(
  _prev: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const t = await getDictionary();

  // The order number is guessable, so the lookup is throttled before it
  // reaches the database.
  const limit = await checkRateLimit("order-lookup");

  if (!limit.allowed) {
    return {
      status: "error",
      message: rateLimitMessage("order-lookup", limit, t),
      fieldErrors: {},
    };
  }

  const parsed = orderAccessSchema.safeParse({
    order_number: text(formData, "order_number"),
    email: text(formData, "email"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: t.actions.checkFields,
      fieldErrors: fieldErrorsFrom(parsed.error.issues),
    };
  }

  const input = parsed.data;
  const admin = createAdminClient();
  const { data: order } = await admin
    .from("digital_orders")
    .select("id, order_number, customer_email")
    .eq("order_number", input.order_number)
    .maybeSingle();

  if (!order || order.customer_email.toLowerCase() !== input.email.toLowerCase()) {
    return {
      status: "error",
      message: t.actions.orderPairNotFound,
      fieldErrors: {},
    };
  }

  const token = createOrderAccessToken(order.order_number, input.email);

  redirect(
    `/order-confirmation/${encodeURIComponent(order.order_number)}?token=${encodeURIComponent(token)}`,
  );
}

/* ------------------------------------------------------------------ */
/* Download a purchased file                                           */
/* ------------------------------------------------------------------ */

export async function requestDownload(
  _prev: DownloadState,
  formData: FormData,
): Promise<DownloadState> {
  const t = await getDictionary();

  // Every request counts — minting a signed URL is the thing worth limiting.
  const limit = await checkRateLimit("download");

  if (!limit.allowed) {
    return {
      status: "error",
      message: rateLimitMessage("download", limit, t),
      files: [],
    };
  }

  const parsed = downloadRequestSchema.safeParse({
    order_number: text(formData, "order_number"),
    email: text(formData, "email"),
    token: text(formData, "token"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: t.actions.requestUnreadable,
      files: [],
    };
  }

  const input = parsed.data;

  // The token says the order number and the email were checked once. It is
  // re-checked here — against the same pair the database is about to verify.
  const payload = verifyOrderAccessToken(input.token, input.order_number);

  if (!payload || payload.email.toLowerCase() !== input.email.toLowerCase()) {
    return {
      status: "error",
      message: t.actions.accessExpired,
      files: [],
    };
  }

  const admin = createAdminClient();

  // The function checks the order number and the email again, refuses an
  // unpaid order, counts the download, and returns the file paths.
  const { data, error } = await admin.rpc("record_order_download", {
    p_order_number: input.order_number,
    p_email: input.email,
  });

  if (error) {
    return {
      status: "error",
      message: error.message.includes("Payment not confirmed")
        ? t.actions.notPaid
        : t.actions.downloadUnavailable,
      files: [],
    };
  }

  const files = (data ?? []) as { storage_path: string; file_name: string }[];

  const signed = await Promise.all(
    files.map(async (file) => {
      const { data: url } = await admin.storage
        .from("private-products")
        .createSignedUrl(file.storage_path, SIGNED_URL_TTL_SECONDS);

      return {
        fileName: file.file_name,
        url: url?.signedUrl ?? "",
      };
    }),
  );

  return {
    status: "success",
    message: "",
    files: signed.filter((file) => Boolean(file.url)),
  };
}
