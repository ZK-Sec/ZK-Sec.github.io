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

export const turkishScopeLabels: Record<string, string> = {
  baseline: 'Tek seferlik varlık ve risk envanteri',
  monitoring: 'Başlangıç envanteri ve düzenli izleme',
};
