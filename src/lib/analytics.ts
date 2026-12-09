export const GA_MEASUREMENT_ID = 'G-N19FJ6FCL1';
export const GA_DISABLE_KEY = `ga-disable-${GA_MEASUREMENT_ID}`;

type InquiryEvent = 'inquiry_form_start' | 'inquiry_email_open' | 'generate_lead';

export function trackInquiry(event: InquiryEvent, engagement: string): void {
  if (Reflect.get(window, GA_DISABLE_KEY) !== false) return;

  const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void };
  try {
    analyticsWindow.gtag?.('event', event, { engagement });
  } catch {
    // A measurement failure must not interfere with the inquiry.
  }
}
