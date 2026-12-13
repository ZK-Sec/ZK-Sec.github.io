// Only carry a draft on explicit same-tab navigation. Never put its text in a URL.
const key = 'zk-inquiry-draft';
export function transferBrief(link: HTMLAnchorElement, draft: () => string) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({ target: link.href, text: draft(), time: Date.now() }));
    } catch {
      event.preventDefault();
      window.prompt(document.documentElement.lang === 'tr' ? 'Taslağı kopyalayıp forma yapıştırın' : 'Copy this draft to paste in the form',draft());
      location.assign(link.href);
    }
  });
}

export function receiveBrief(field: HTMLTextAreaElement) {
  try {
    const raw = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (!raw || field.value) return;
    const draft = JSON.parse(raw);
    if (draft.target === location.href && Date.now() - draft.time < 60000 && typeof draft.text === 'string') {
      field.value = draft.text.slice(0,field.maxLength);
    }
  } catch {
    // The form also works without storage.
  }
}
