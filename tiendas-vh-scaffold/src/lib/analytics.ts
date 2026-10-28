type AnalyticsEvent =
  | "product_select"
  | "social_click"
  | "contact_form_start"
  | "contact_form_attempt"
  | "contact_form_submit"
  | "generate_lead"
  | "map_embed_loaded";

type AnalyticsParameters = Record<string, string | number>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, string | number>>;
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  parameters: AnalyticsParameters = {},
) {
  if (
    typeof window === "undefined" ||
    process.env.NODE_ENV !== "production" ||
    !process.env.NEXT_PUBLIC_GTM_ID
  ) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ...parameters, event });
}
