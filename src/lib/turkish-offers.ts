import type { offers } from './offers';
import { exposureGuideLanguageAlternates, workshopGuideLanguageAlternates } from './resources';

type OfferId = (typeof offers)[number]['slug'];

interface TurkishOffer {
  slug: string;
  searchContext: string;
  description: string;
  fit: string;
  brief: string;
  quoteFactors: string;
  scope: { title: string; detail: string }[];
  deliverables: string[];
  questions: { question: string; answer: string }[];
  example?: { title: string; context: string; outcome: string };
  guide?: { path: string; label: string };
}

export const turkishOffers: Record<OfferId, TurkishOffer> = {
  'application-security-review': {
    slug: 'web-api-guvenlik-testi',
    searchContext: 'SaaS Testi',
    description: 'SaaS ürününüz için bağımsız web ve API güvenlik testi. Kritik iş akışları, yetki sınırları, teknik bulgular ve düzeltme öncelikleri tek kapsamda.',
    fit: 'Yeni bir ürün sürümü çıkaran, kurumsal müşteri incelemesine hazırlanan veya önemli erişim değişikliklerini doğrulamak isteyen SaaS ekipleri için.',
    brief: 'İlk talepte uygulamayı veya API’yi, kritik iş akışlarını, yaklaşık rol sayısını ve varsa hedef tarihi belirtin.',
    quoteFactors: 'Uygulama ve API sayısı, roller, ortamlar, raporun hedef kitlesi ve düzeltme sonrası yeniden test ihtiyacı süreyi ve teklifi belirler.',
    scope: [
      { title: 'İncelenecek ürün ve ortam', detail: 'Uygulama, API sürümü, müşteri ve yönetici rolleri ile kapsam dışı alanlar yazılı olarak belirlenir.' },
      { title: 'Yetkilendirme ve iş mantığı', detail: 'Kritik işlemler, rol izinleri ve müşteri çalışma alanları arasındaki veri sınırları üzerinde durulur.' },
      { title: 'Düzeltme ve kapanış', detail: 'Bulguları mühendislik ekibi için önceliklendiririz. Yeniden test kapsamdaysa üzerinde anlaşılan düzeltmelerin durumunu kaydederiz.' },
    ],
    deliverables: ['Ürün ve güvenlik ekipleri için yönetici özeti', 'İş etkisi ve düzeltme önerileriyle önceliklendirilmiş teknik bulgular', 'Kapsama alınan düzeltmeler için yeniden test kaydı'],
    questions: [
      { question: 'Müşterimiz sızma testi raporu istiyor. Teklifte ne belirtmeliyiz?', answer: 'Müşterinizin istediği ürün sürümünü, ortamı, test kapsamını ve belge biçimini paylaşın. Varsa zorunlu test standardını, akreditasyon koşulunu ve paylaşım tarihini baştan bildirin.' },
      { question: 'Üretim ortamı kapsamda olabilir mi?', answer: 'Onaylı ortamları ve çalışma sınırlarını baştan belirleriz. Test hesapları ve erişim bilgileri, üzerinde anlaştığımız güvenli kanal üzerinden ele alınır.' },
    ],
    guide: { path: '/tr/web-api-guvenlik-incelemesi/', label: 'Web ve API incelemesi kapsam rehberi' },
  },
  'ai-security-review': {
    slug: 'yapay-zeka-guvenlik-testi',
    searchContext: 'LLM ve RAG',
    description: 'SaaS ürününüzdeki LLM, RAG ve AI agent iş akışları için yapay zekâ güvenlik testi. Belge erişimi, araç izinleri ve yayın öncesi doğrulanacak kontroller.',
    fit: 'Müşteri verisi kullanan bir AI özelliğini devreye alan, belgeden yanıt üreten bir asistan geliştiren veya ajanı iş sistemlerine bağlayan ürün ekipleri için.',
    brief: 'İlk talepte iş akışını, hedef kullanıcıları, veri türlerini, bağlı araçları ve yayın tarihinizi özetleyin.',
    quoteFactors: 'İş akışı sayısı, bağlantılar, veri sınırları ve yayına çıkış koşulları değerlendirme kapsamını ve süreyi belirler.',
    scope: [
      { title: 'RAG ve belge erişimi', detail: 'Kullanıcı rolleri ve müşteri çalışma alanları için hangi belgelerin ve kaynak bağlantılarının gösterilebileceğini değerlendiririz.' },
      { title: 'Ajan izinleri ve insan onayı', detail: 'Bağlı araçların erişim sınırları, işlem izinleri ve önemli adımlarda gereken insan onayı kapsamda belirlenir.' },
      { title: 'Veri akışı ve yayın kararı', detail: 'Verinin hangi sistemler arasında taşındığını ve pilot ya da canlı yayın öncesi hangi kontrollerin doğrulanacağını netleştiririz.' },
    ],
    deliverables: ['Mimari ve veri akışındaki yetki sınırlarının özeti', 'Öncelik sırasına göre bulgular ve kontrol önerileri', 'Yayın kararı için doğrulama ölçütleri ve kontrol listesi'],
    questions: [
      { question: 'Hazır bir model API’si kullanıyorsak inceleme neyi kapsar?', answer: 'İncelemede ürününüzün modele verdiği veriler, kaynak erişimleri, bağlı araçlar ve kullanıcı izinleri ele alınabilir. Hangi iş akışlarının kapsamda olduğunu birlikte belirleriz.' },
      { question: 'İlk görüşmede üretim verisi paylaşmalı mıyız?', answer: 'İlk görüşmede veri türleri, örnek iş akışları ve rol sınırlarının özeti yeterlidir. Hassas kanıt ve erişim gerektiğinde güvenli kanalı ayrıca kararlaştırırız.' },
    ],
    guide: { path: '/tr/yapay-zeka-guvenlik-incelemesi/', label: 'Yapay zekâ güvenliği inceleme rehberi' },
  },
  'external-attack-surface-management': {
    slug: 'dis-saldiri-yuzeyi-yonetimi',
    searchContext: 'SaaS',
    description: 'İnternete açık alan adları ve servisler için varlık envanteri oluşturun. Sahipliği doğrulayın, riskleri önceliklendirin ve düzenli izleme planlayın.',
    fit: 'Altyapı taşıması, şirket satın alması veya ekip değişimi sonrasında internete açık varlıklarının sahipliğini netleştirmek isteyen kuruluşlar için.',
    brief: 'İlk talepte kapsama girecek iş birimlerini, bilinen alan adlarını, son değişiklikleri ve tek seferlik inceleme mi düzenli izleme mi istediğinizi özetleyin.',
    quoteFactors: 'Varlık sayısı, sahiplik doğrulama ihtiyacı ve tekrar inceleme sıklığı süreyi ve teklifi belirler.',
    scope: [
      { title: 'Başlangıç envanteri', detail: 'Onaylanan alan adları ve internete açık servisler değerlendirilir. Bilinen sahiplerle araştırılması gereken kayıtlar ayrı gösterilir.' },
      { title: 'Risk ve sahiplik', detail: 'Doğrulanan riskler, sorumlular ve çözüm önerileriyle kaydedilir.' },
      { title: 'Düzenli izleme seçeneği', detail: 'Gerekiyorsa hangi değişikliklerin inceleneceği, bildirim kişileri ve takip sıklığı başlangıç incelemesinden sonra kararlaştırılır.' },
    ],
    deliverables: ['Kapsamdaki varlıklar ve bilinen sahipleri', 'Önceliklendirilmiş risk kaydı ve iyileştirme önerileri', 'Başlangıç raporu ve ekiple değerlendirme görüşmesi'],
    example: {
      title: 'Altyapı taşıması sonrası örnek envanter kaydı',
      context: 'Bir müşteri durum sayfası yeni platforma taşındı. Eski servis hâlâ internete açık ve hangi ekibin kapatma kararı vereceği belirsiz.',
      outcome: 'Envanterde eski ve yeni servis ayrı tutulur. Platform ekibi yeni servisin trafiğini doğrular. Eski servisin sahibi, iş gerekçesini ve kapatma tarihini kayda geçirir. Sahiplik belirlenemediyse açık karar için bir sorumlu ve takip tarihi atanır.',
    },
    guide: { path: exposureGuideLanguageAlternates.tr, label: 'Dış saldırı yüzeyi kapsam rehberi' },
    questions: [
      { question: 'Bir varlığın sahibini bilmiyorsak ne olur?', answer: 'Sahipliği doğrulanmamış varlıkları ayrı kaydederiz. Kurumunuzda doğrulamayı yapabilecek kişiyi ve takip adımını birlikte belirleriz.' },
      { question: 'Düzenli izlemeyi daha sonra ekleyebilir miyiz?', answer: 'Evet. Başlangıç envanteri sonrasında izleme ihtiyacını ve değişikliklerin nasıl raporlanacağını ayrıca görüşebiliriz.' },
    ],
  },
  'secure-development-workshop': {
    slug: 'guvenli-yazilim-gelistirme-atolyesi',
    searchContext: 'Atölye',
    description: 'Mühendislik ekipleri için özel uygulama güvenliği atölyesi. Tekrarlayan web ve API güvenlik bulgularını tasarım, kod inceleme ve yayın kontrollerine dönüştürün.',
    fit: 'Yayın öncesi güvenlik kontrollerini tutarlı hâle getirmek veya benzer web ve API sorunlarının tekrarını azaltmak isteyen mühendislik ekipleri için.',
    brief: 'İlk talepte ekip büyüklüğünü, katılımcı rollerini, istenen formatı ve üzerinde durmak istediğiniz güvenlik konularını paylaşın.',
    quoteFactors: 'Katılımcı sayısı, teknik düzey, seçilen konular ve materyalin özelleştirilmesi çalışma süresini ve teklifi belirler.',
    scope: [
      { title: 'Öğrenme hedefleri', detail: 'Hangi teknik kararların atölye sonrasında daha tutarlı alınması gerektiğini ekiple belirleriz.' },
      { title: 'Uygulamalı senaryolar', detail: 'Web ve API iş akışlarına uygun örnekler, çalışma için belirlenen eğitim ortamında ele alınır.' },
      { title: 'Projeye aktarım', detail: 'Katılımcılar için yayın öncesinde ve kod incelemesinde uygulanabilecek kontroller oluştururuz.' },
    ],
    deliverables: ['Katılımcı rollerine göre planlanmış atölye', 'Ekip için uygulanabilir güvenlik kontrol listesi', 'Takip çalışmaları için öneriler'],
    example: {
      title: 'Örnek atölye çıktısı: API yetki kontrolleri',
      context: 'Geliştirme ekibi yeni API özelliklerinde rol izinlerini farklı yöntemlerle değerlendiriyor. Atölyede ürün ekibi ve geliştiriciler erişim kurallarını ortak bir rol tablosunda ifade eder.',
      outcome: 'Ekip, pull request incelemesine rol tablosunun güncellenmesini ve beklenen izinlerin testlerle belgelenmesini ekler. Yayın sorumlusu hangi kanıtların inceleneceğini ve istisnaları kimin onaylayacağını belirler.',
    },
    guide: { path: workshopGuideLanguageAlternates.tr, label: 'Secure Development Workshop kapsam rehberi' },
    questions: [
      { question: 'Kendi ürünümüzden örnek kullanabilir miyiz?', answer: 'Kapsam görüşmesinde hassas bilgi içermeyen tema veya örnekleri paylaşabilirsiniz. Atölye içeriğini bu örneklerden yararlanarak planlayabiliriz.' },
      { question: 'Atölye dili ve formatı nasıl belirlenir?', answer: 'Katılımcıların dil ve format tercihlerini ilk görüşmede alırız. İçerik ve teslimat biçimi teklif aşamasında netleşir.' },
    ],
  },
};

export function turkishOfferPath(offer: TurkishOffer) {
  return `/tr/hizmetler/${offer.slug}/`;
}
