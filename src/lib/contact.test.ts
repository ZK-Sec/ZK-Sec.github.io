import { describe, expect, it, vi, afterEach } from 'vitest';
import { ContactSendError, sendContactMessage, validateContactForm } from './contact';

const valid = { company: ' Acme Ltd ', email: ' jane@acme.com ', message: ' Hello ' };

afterEach(() => {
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

describe('sendContactMessage', () => {
  it('sends trimmed fields to the same-origin Worker', async () => {
    const send = vi.fn().mockResolvedValue(Response.json({ code: 'sent' }));
    await expect(sendContactMessage(valid, send)).resolves.toBeUndefined();
    expect(send).toHaveBeenCalledWith(
      '/api/project-inquiry',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ company: 'Acme Ltd', email: 'jane@acme.com', message: 'Hello' }),
      }),
    );
  });

  it.each([400, 502])('handles rejection status %s', async (status) => {
    const send = vi.fn().mockResolvedValue(Response.json({ code: 'invalid_input' }, { status }));
    await expect(sendContactMessage(valid, send)).rejects.toBeInstanceOf(ContactSendError);
  });

  it('does not report success when the endpoint returns other content', async () => {
    const send = vi.fn().mockResolvedValue(new Response('<html>Unexpected page</html>'));
    await expect(sendContactMessage(valid, send)).rejects.toBeInstanceOf(ContactSendError);
  });

  it('handles network failures', async () => {
    const send = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(sendContactMessage(valid, send)).rejects.toBeInstanceOf(ContactSendError);
  });

  it('reports rate limiting', async () => {
    const send = vi.fn().mockResolvedValue(new Response(null, { status: 429 }));
    await expect(sendContactMessage(valid, send)).rejects.toThrow(/Too many requests/);
  });

  it('times out when the Worker never responds', async () => {
    vi.useFakeTimers();
    const send = vi.fn().mockReturnValue(new Promise(() => {}));
    const result = expect(sendContactMessage(valid, send)).rejects.toThrow(/timed out/);
    await vi.advanceTimersByTimeAsync(15000);
    await result;
    expect(send.mock.calls[0][1].signal.aborted).toBe(true);
  });
});
