(() => {
  // Prepare the email alternative before the form bundle loads.
  const contactAction = document.getElementById('contact-action');
  const turkish = contactAction.dataset.language === 'tr';
  const baseSubject = contactAction.dataset.emailSubject;
  const form = document.getElementById('lead-form');
  const showEmail = () => {
    contactAction.dataset.configured = 'no';
    form.hidden = true;
  };
  if (!window.isSecureContext) {
    showEmail();
  } else {
    // Module scripts run before DOMContentLoaded, even when the CDN returns an empty file.
    document.addEventListener('DOMContentLoaded', () => {
      if (form.querySelector('fieldset').disabled) showEmail();
    }, { once: true });
  }
  const engagement = document.getElementById('engagement');
  const exposureEngagement = engagement.dataset.exposureEngagement;
  const scopeChoice = document.getElementById('exposure-scope-choice');
  const exposureScope = document.getElementById('exposure-scope');
  const emailLinks = document.querySelectorAll('[data-inquiry-email]');
  const languageLinks = document.querySelectorAll('[data-contact-language]');
  const emailNote = document.getElementById('email-inquiry-note');
  const defaultEmailNote = emailNote.textContent;
  const contactContext = document.getElementById('contact-context');
  const contextLink = document.getElementById('contact-context-link');
  const inquiryBrief = document.getElementById('inquiry-brief');

  const params = new URLSearchParams(location.search);
  const requested = params.get('engagement');
  const requestedScope = params.get('scope');
  if (Array.from(engagement.options).some(({ value }) => value === requested)) {
    engagement.value = requested;
  }
  if (engagement.value === exposureEngagement
    && Array.from(exposureScope.options).some(({ value }) => value === requestedScope)) {
    exposureScope.value = requestedScope;
  }

  const updateInquiryDetails = () => {
    const exposureSelected = engagement.value === exposureEngagement;
    scopeChoice.hidden = !exposureSelected;
    exposureScope.disabled = !exposureSelected;

    const option = engagement.value ? engagement.selectedOptions[0] : undefined;
    const title = option?.text ?? '';
    const serviceHref = option?.dataset.serviceHref;
    if (inquiryBrief) {
      inquiryBrief.textContent = option?.dataset.inquiryBrief ?? '';
      inquiryBrief.hidden = !inquiryBrief.textContent;
    }
    contactContext.hidden = !serviceHref;
    if (serviceHref) {
      contextLink.href = serviceHref;
      contextLink.textContent = title;
    }

    // The four shared offers exist in both contact forms. English-only services do not.
    const sharedOffer = serviceHref?.startsWith('/engagements/') || serviceHref?.startsWith('/tr/hizmetler/');
    for (const link of languageLinks) {
      const url = new URL(link.href);
      if (sharedOffer) url.searchParams.set('engagement', option.value);
      else url.searchParams.delete('engagement');
      if (exposureSelected && exposureScope.value) url.searchParams.set('scope', exposureScope.value);
      else url.searchParams.delete('scope');
      link.href = url.href;
    }

    const scope = exposureSelected && exposureScope.value ? exposureScope.selectedOptions[0].text : '';
    const label = [title, scope].filter(Boolean).join(' — ');
    const subject = label ? `${baseSubject}: ${label}` : baseSubject;
    for (const link of emailLinks) {
      const url = new URL(link.href);
      url.searchParams.set('subject', subject);
      link.href = url.href.replaceAll('+', '%20');
    }
    emailNote.textContent = label && !turkish
      ? `For ${label}, include your company, what needs reviewing, and any target date. Keep credentials and internal evidence for an agreed secure channel.`
      : defaultEmailNote;
  };

  updateInquiryDetails();
  engagement.addEventListener('change', updateInquiryDetails);
  exposureScope.addEventListener('change', updateInquiryDetails);
})();
