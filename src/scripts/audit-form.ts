/**
 * Audit form submission. A valid form opens WhatsApp with every answer filled into a
 * message to BizMeUp; the visitor presses Send. If PUBLIC_FORM_ENDPOINT is set, a copy is
 * also posted to the Google Apps Script web app (Sheet row and email alert).
 */
import { whatsappUrl } from '../config/site';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const PHONE = /^(?:\+?91|0)?[6-9]\d{9}$/;

const messages: Record<string, string> = {
  name: 'Please add your name.',
  business: 'Please add your business name.',
  phone: 'Enter a 10-digit mobile number.',
};

function normalisePhone(value: string) {
  return value.replace(/[\s\-().]/g, '');
}

function setFieldError(form: HTMLFormElement, name: string, message: string | null) {
  const input = form.elements.namedItem(name) as HTMLInputElement | null;
  const error = form.querySelector<HTMLElement>(`#err-${name}`);
  if (!input || !error) return;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  error.textContent = message ?? '';
  error.hidden = !message;
}

function validate(form: HTMLFormElement) {
  const data = new FormData(form);
  const invalid: string[] = [];
  for (const name of ['name', 'business']) {
    const ok = String(data.get(name) ?? '').trim().length > 0;
    setFieldError(form, name, ok ? null : messages[name]);
    if (!ok) invalid.push(name);
  }
  const phoneOk = PHONE.test(normalisePhone(String(data.get('phone') ?? '')));
  setFieldError(form, 'phone', phoneOk ? null : messages.phone);
  if (!phoneOk) invalid.push('phone');
  return invalid;
}

/** Optional record in Google Sheets. Runs in the background and never blocks the visitor. */
function saveCopy(endpoint: string, body: URLSearchParams) {
  if (!endpoint) return;
  fetch(endpoint, { method: 'POST', body, keepalive: true }).catch(() => {});
}

function message(body: URLSearchParams) {
  const lines: [string, string][] = [
    ['Name', 'name'],
    ['Business', 'business'],
    ['Industry', 'industry'],
    ['Phone', 'phone'],
    ['Website or Instagram', 'link'],
    ['Need help with', 'services'],
    ['Monthly budget', 'budget'],
  ];
  const answers = lines.filter(([, key]) => body.get(key)).map(([label, key]) => `${label}: ${body.get(key)}`);
  return ['Hi BizMeUp, I’d like a free visibility audit.', '', ...answers].join('\n');
}

export function initAuditForms() {
  document.querySelectorAll<HTMLFormElement>('.audit-form').forEach((form) => {
    if (form.dataset.ready) return;
    form.dataset.ready = 'true';

    const wrap = form.closest<HTMLElement>('.audit-form-wrap');
    const success = wrap?.querySelector<HTMLElement>('.audit-success');
    const whatsapp = wrap?.querySelector<HTMLAnchorElement>('.audit-whatsapp');

    // Clear a field's error as soon as it is corrected.
    form.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      if (target.getAttribute('aria-invalid') === 'true') validate(form);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const invalid = validate(form);
      if (invalid.length) {
        (form.elements.namedItem(invalid[0]) as HTMLInputElement | null)?.focus();
        return;
      }

      const data = new FormData(form);
      // Honeypot filled: quietly pretend it worked.
      const isBot = String(data.get('company_website') ?? '').length > 0;

      const body = new URLSearchParams({
        name: String(data.get('name')).trim(),
        business: String(data.get('business')).trim(),
        phone: normalisePhone(String(data.get('phone'))),
        link: String(data.get('link') ?? '').trim(),
        services: data.getAll('services').join(', '),
        budget: String(data.get('budget') ?? ''),
        // Set when the visitor arrives from an industry page
        industry: (new URLSearchParams(window.location.search).get('industry') ?? '').slice(0, 60),
        page: window.location.pathname,
      });

      const url = whatsappUrl(message(body));
      if (whatsapp) whatsapp.href = url;

      if (!isBot) {
        // Must run directly inside the click, or the browser blocks the new tab.
        const tab = window.open(url, '_blank');
        if (tab) tab.opener = null;
        saveCopy(form.dataset.endpoint ?? '', body);
        window.gtag?.('event', 'generate_lead', { form: 'visibility_audit' });
        window.fbq?.('track', 'Lead');
        // New tab blocked (some in-app browsers): go to WhatsApp in this one.
        if (!tab) window.location.href = url;
      }
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    });
  });
}
