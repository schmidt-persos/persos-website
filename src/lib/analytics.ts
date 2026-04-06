type EventName =
  | "cta_click"
  | "form_start"
  | "form_submit"
  | "form_error"
  | "job_view"
  | "phone_click"
  | "navigation"
  | "quiz_complete"
  | "modal_open"
  | "modal_close";

interface EventData {
  category?: string;
  label?: string;
  value?: string | number;
  [key: string]: unknown;
}

export function trackEvent(name: EventName, data?: EventData) {
  if (import.meta.env.DEV) {
    console.log(`[Analytics] ${name}`, data);
  }

  // Future SDK integration:
  // gtag("event", name, data);
  // plausible(name, { props: data });
  // posthog.capture(name, data);
}
