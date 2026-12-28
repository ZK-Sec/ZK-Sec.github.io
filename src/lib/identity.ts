export const brand = 'Zero Knowledge Security';
export const legalName = 'Zero Knowledge Teknoloji Anonim Şirketi';
export const employeeCount = 10;
export const salesPhone = { display: '+1 (564) 544-8505', international: '+15645448505' };
export const companyProfiles = {
  linkedIn: 'https://www.linkedin.com/company/zero-knowledge-security/',
  clutch: 'https://clutch.co/profile/zero-knowledge-security',
  techBehemoths: 'https://techbehemoths.com/company/zero-knowledge-security',
  crunchbase: 'https://www.crunchbase.com/organization/zero-knowledge-security',
} as const;

export const homeLanguageAlternates = { en: '/', tr: '/tr/', 'x-default': '/' };

export const positioning = {
  title: 'SaaS Product Security Consulting',
  description: 'Independent web and API penetration testing and AI application security reviews for SaaS teams preparing for releases and enterprise customer reviews.',
  summary: 'Independent product security consulting for SaaS teams.',
  hero: 'Web and API penetration testing and AI security reviews to prioritize fixes before a release or enterprise customer review.',
  category: 'Independent security consulting',
  focus: 'Our core work is web and API penetration testing and AI application security reviews. Exposure management and developer workshops support the wider product security lifecycle.',
  tr: {
    title: 'SaaS Ürün Güvenliği Danışmanlığı',
    description: 'SaaS ekipleri için web ve API sızma testleri, yapay zekâ güvenlik incelemeleri. Yeni sürüm ve kurumsal müşteri değerlendirmelerine hazırlanın.',
    summary: 'SaaS ekipleri için bağımsız ürün güvenliği danışmanlığı.',
    hero: 'Yeni sürüm veya kurumsal müşteri değerlendirmesi öncesinde web ve API sızma testleri ve yapay zekâ güvenlik incelemeleriyle düzeltmeleri önceliklendirin.',
    category: 'Bağımsız güvenlik danışmanlığı',
    focus: 'Ana uzmanlığımız web ve API sızma testleri ile yapay zekâ uygulama güvenliği incelemeleri. Saldırı yüzeyi yönetimi ve geliştirici atölyeleri ürün güvenliği sürecini destekler.',
  },
} as const;

export const founder = {
  name: 'Mithat Gögebakan',
  languageAlternates: { en: '/mithat-gogebakan/', tr: '/tr/mithat-gogebakan/' },
  profile: 'https://cz.linkedin.com/in/mgogebakan/en',
  disclosureCredit: 'https://bounty.github.com/researchers/mithatgogebakan.html',
  kanboardAdvisory: 'https://www.invicti.com/web-applications-advisories/ns-19-001-reflected-cross-site-scripting-in-kanboard',
  kanboardCve: 'https://nvd.nist.gov/vuln/detail/CVE-2019-7324',
  fogBugzAcknowledgment: 'https://support.fogbugz.com/en-us/article/53596-reporting-security-issues-on-fogbugz',
} as const;
