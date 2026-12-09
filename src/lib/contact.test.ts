import { describe, expect, it, vi, afterEach } from 'vitest';
import { EmailJSResponseStatus } from '@emailjs/browser';
import {
  CONTACT_RECIPIENT,
  ContactSendError,
  buildTemplateParams,
  getEmailJSConfig,
  sendContactMessage,
  validateContactForm,
} from './contact';

const config = { publicKey: 'pk', serviceId: 'service_x', templateId: 'template_x' };
const valid = { company: ' Acme Ltd ', email: ' jane@acme.com ', message: ' Hello ' };

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('validateContactForm', () => {
  it('accepts valid input', () => {
    expect(validateContactForm(valid)).toEqual({});
  });

  it('requires all fields', () => {
    expect(validateContactForm({ company: ' ', email: '', message: '\n' })).toEqual({
      company: expect.any(String),
      email: expect.any(String),
      message: expect.any(String),
    });
  });

  it.each(['jane', 'jane@', 'jane@acme', 'ja ne@acme.com', '@acme.com'])('rejects invalid email %s', (email) => {
    expect(validateContactForm({ ...valid, email }).email).toBeDefined();
  });
});

describe('getEmailJSConfig', () => {
  it('keeps the email fallback for the example environment values', () => {
    expect(getEmailJSConfig({
      VITE_EMAILJS_PUBLIC_KEY: 'your_public_key',
      VITE_EMAILJS_SERVICE_ID: 'service_xxxxxxx',
      VITE_EMAILJS_TEMPLATE_ID: 'template_xxxxxxx',
    })).toBeNull();
  });

  it('returns null when any variable is missing', () => {
    expect(getEmailJSConfig({ VITE_EMAILJS_PUBLIC_KEY: 'pk', VITE_EMAILJS_SERVICE_ID: 's' })).toBeNull();
  });

  it('returns trimmed config', () => {
    expect(
      getEmailJSConfig({
        VITE_EMAILJS_PUBLIC_KEY: ' pk ',
        VITE_EMAILJS_SERVICE_ID: 'service_x',
        VITE_EMAILJS_TEMPLATE_ID: 'template_x',
      }),
    ).toEqual(config);
  });
});

describe('buildTemplateParams', () => {
  it('maps fields and sets recipient and reply-to', () => {
    expect(buildTemplateParams(valid)).toEqual({
      to_name: 'Zero Knowledge Security',
      to_email: CONTACT_RECIPIENT,
      from_name: 'Acme Ltd',
      from_email: 'jane@acme.com',
      reply_to: 'jane@acme.com',
      message: 'Hello',
    });
  });
});

describe('sendContactMessage', () => {
  it('resolves only when EmailJS confirms success', async () => {
    const send = vi.fn().mockResolvedValue(new EmailJSResponseStatus(200, 'OK'));
    await expect(sendContactMessage(valid, config, send)).resolves.toBeUndefined();
    expect(send).toHaveBeenCalledWith(
      'service_x',
      'template_x',
      expect.objectContaining({ reply_to: 'jane@acme.com' }),
      expect.objectContaining({ publicKey: 'pk' }),
    );
  });

  it('fails without calling EmailJS when not configured', async () => {
    const send = vi.fn();
    await expect(sendContactMessage(valid, null, send)).rejects.toBeInstanceOf(ContactSendError);
    expect(send).not.toHaveBeenCalled();
  });

  it('turns EmailJS errors into a user-facing error without logging form data', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const send = vi.fn().mockRejectedValue(new EmailJSResponseStatus(412, 'Gmail_API: Invalid grant'));
    await expect(sendContactMessage(valid, config, send)).rejects.toBeInstanceOf(ContactSendError);
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/jane@acme\.com|Hello|Acme/);
  });

  it('handles network failures', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const send = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(sendContactMessage(valid, config, send)).rejects.toBeInstanceOf(ContactSendError);
  });

  it('reports rate limiting', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const send = vi.fn().mockRejectedValue(new EmailJSResponseStatus(429, 'Too many requests'));
    await expect(sendContactMessage(valid, config, send)).rejects.toThrow(/Too many requests/);
  });

  it('times out when EmailJS never responds', async () => {
    vi.useFakeTimers();
    const send = vi.fn().mockReturnValue(new Promise(() => {}));
    const result = expect(sendContactMessage(valid, config, send)).rejects.toThrow(/timed out/);
    await vi.advanceTimersByTimeAsync(15000);
    await result;
  });
});
