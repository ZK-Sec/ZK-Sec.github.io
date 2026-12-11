export const GA_MEASUREMENT_ID = 'G-N19FJ6FCL1';
export const GA_DISABLE_KEY = `ga-disable-${GA_MEASUREMENT_ID}`;

type InquiryEvent = 'inquiry_form_start' | 'inquiry_email_open' | 'inquiry_phone_click' | 'generate_lead';

export function trackInquiry(event: InquiryEvent, engagement: string): boolean {
  if (Reflect.get(window, GA_DISABLE_KEY) !== false) return false;

  const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void };
  if (!analyticsWindow.gtag) return false;
  try {
    analyticsWindow.gtag('event', event, { engagement });
    return true;
  } catch {
    // A measurement failure must not interfere with the inquiry.
    return false;
  }
}
