export const turkishInquiryTitle = 'Siber güvenlik danışmanlığı talebi';

const turkishBrief = [
  'Şirket:',
  'Kapsam veya amaç:',
  'Hedef tarih:',
  'Raporlama veya tedarik gereksinimleri:',
  '',
].join('\r\n');

export function turkishInquiryEmail(recipient: string) {
  return `mailto:${recipient}?subject=${encodeURIComponent(turkishInquiryTitle)}&body=${encodeURIComponent(turkishBrief)}`;
}

export const turkishOfferTitles: Partial<Record<string, string>> = {
  'application-security-review': 'Web uygulaması ve API güvenliği',
  'ai-security-review': 'Yapay zekâ uygulama güvenliği',
  'external-attack-surface-management': 'Dış saldırı yüzeyi yönetimi',
  'secure-development-workshop': 'Güvenli yazılım geliştirme atölyesi',
};

export const turkishScopeLabels: Record<string, string> = {
  baseline: 'Tek seferlik varlık ve risk envanteri',
  monitoring: 'Başlangıç envanteri ve düzenli izleme',
};
