import { brand } from './identity';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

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

export interface EmailJSConfig {
  publicKey: string;
  serviceId: string;
  templateId: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 5000;
const REQUEST_TIMEOUT_MS = 15000;

export function getEmailJSConfig(env: Record<string, string | undefined> = {
  VITE_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  VITE_EMAILJS_SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  VITE_EMAILJS_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
}): EmailJSConfig | null {
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  const serviceId = env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  if (!publicKey || publicKey === 'your_public_key') return null;
  if (!serviceId || serviceId === 'service_xxxxxxx') return null;
  if (!templateId || templateId === 'template_xxxxxxx') return null;
  return { publicKey, serviceId, templateId };
}

export function validateContactForm(data: ContactFormData): ContactErrors {
  const errors: ContactErrors = {};
  if (!data.company.trim()) errors.company = 'Please enter your name or company.';
  if (!data.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!data.message.trim()) errors.message = 'Please enter a message.';
  else if (data.message.length > MAX_MESSAGE_LENGTH) errors.message = `Message must be under ${MAX_MESSAGE_LENGTH} characters.`;
  return errors;
}

// Parameter names must match the variables used in the EmailJS template.
export function buildTemplateParams(data: ContactFormData) {
  const email = data.email.trim();
  return {
    to_name: brand,
    to_email: CONTACT_RECIPIENT,
    from_name: data.company.trim(),
    from_email: email,
    reply_to: email,
    message: data.message.trim(),
  };
}

export class ContactSendError extends Error {}

export async function sendContactMessage(
  data: ContactFormData,
  config: EmailJSConfig | null = getEmailJSConfig(),
  send: typeof emailjs.send = emailjs.send,
): Promise<void> {
  if (!config) {
    throw new ContactSendError(`The contact form is unavailable. Please email us at ${CONTACT_RECIPIENT}.`);
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new ContactSendError('The request timed out before delivery could be confirmed. You can copy your inquiry and email us to follow up.')),
      REQUEST_TIMEOUT_MS,
    );
  });

  try {
    const response = await Promise.race([
      send(config.serviceId, config.templateId, buildTemplateParams(data), {
        publicKey: config.publicKey,
        limitRate: { id: 'contact-form', throttle: 10000 },
      }),
      timeout,
    ]);
    if (response.status !== 200) {
      throw new ContactSendError(`The message could not be sent. Please try again or email us at ${CONTACT_RECIPIENT}.`);
    }
  } catch (error) {
    if (error instanceof ContactSendError) throw error;
    // Log only the service status, never the submitted form contents.
    if (error instanceof EmailJSResponseStatus) {
      console.error(`Contact form: EmailJS error ${error.status}`);
      if (error.status === 429) {
        throw new ContactSendError('Too many requests. Please wait a moment and try again.');
      }
    } else {
      console.error('Contact form: network error');
    }
    throw new ContactSendError(`The message could not be sent. Please try again or email us at ${CONTACT_RECIPIENT}.`);
  } finally {
    clearTimeout(timer);
  }
}
