export const CONTACT_RECIPIENT = 'contact@zeroknowledges.com';

const briefTemplate = [
  'Company:',
  'Scope or goal:',
  'Target date (if known):',
  'Reporting or procurement requirements (if known):',
  '',
].join('\r\n');

export const PROJECT_INQUIRY_EMAIL = `mailto:${CONTACT_RECIPIENT}?subject=Project%20inquiry&body=${encodeURIComponent(briefTemplate)}`;

export interface ContactFormData {
  company: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 5000;
const REQUEST_TIMEOUT_MS = 15000;

export function validateContactForm(data: ContactFormData): ContactErrors {
  const errors: ContactErrors = {};
  if (!data.company.trim()) errors.company = 'Please enter your name or company.';
  if (!data.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!data.message.trim()) errors.message = 'Please enter a message.';
  else if (data.message.length > MAX_MESSAGE_LENGTH) errors.message = `Message must be under ${MAX_MESSAGE_LENGTH} characters.`;
  return errors;
}

export class ContactSendError extends Error {}

export async function sendContactMessage(data: ContactFormData, send: typeof fetch = fetch): Promise<void> {
  const controller = new AbortController();
  const failure = `The message could not be sent. Please try again or email us at ${CONTACT_RECIPIENT}.`;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new ContactSendError('The request timed out. You can copy your inquiry and email us to follow up.'));
      controller.abort();
    }, REQUEST_TIMEOUT_MS);
  });

  async function submit() {
    const response = await send('/api/project-inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        company: data.company.trim(),
        email: data.email.trim(),
        message: data.message.trim(),
      }),
      signal: controller.signal,
    });
    if (response.status === 429) {
      throw new ContactSendError('Too many requests. Please wait a moment and try again.');
    }
    if (!response.ok || (await response.json()).code !== 'sent') throw new ContactSendError(failure);
  }

  try {
    await Promise.race([submit(), timeout]);
  } catch (error) {
    if (error instanceof ContactSendError) throw error;
    throw new ContactSendError(failure);
  } finally {
    clearTimeout(timer);
  }
}
