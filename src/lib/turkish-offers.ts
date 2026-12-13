import type { offers } from './offers';
import { exposureGuideLanguageAlternates, workshopGuideLanguageAlternates } from './resources.ts';

type OfferId = (typeof offers)[number]['slug'];

interface TurkishOffer {
  slug: string;
  trigger: string;
  result: string;
  searchContext: string;
  description: string;
  fit: string;
  brief: string;
  quoteFactors: string;
  scope: { title: string; detail: string }[];
  deliverables: string[];
  questions: { question: string; answer: string }[];
  example?: { title: string; context: string; outcome: string };
  guide: { path: string; label: string };
}

export const turkishOffers: Record<OfferId, TurkishOffer> = {
  'application-security-review': {
    slug: 'web-api-guvenlik-testi',
    searchContext: 'SaaS uygulamaları',
    trigger: 'Yeni sürüm veya müşteri değerlendirmesi öncesinde',
    result: 'Öncelik sırasına göre düzeltme planı',
    description: 'Web uygulamanızda ve API’nizde kullanıcı yetkilerini test ederiz. Her bulgunun işinize etkisini ve düzeltme önceliğini açıklarız.',
    fit: 'Yeni bir sürüm yayımlayacak, müşterisine bağımsız bir rapor sunacak veya erişim izinlerindeki değişiklikleri doğrulayacak SaaS ekipleri için uygundur.',
    brief: 'Test edilecek uygulamayı veya API’yi, kritik iş akışlarını, yaklaşık rol sayısını ve varsa hedef tarihi belirtin.',
    quoteFactors: 'Uygulama ve API sayısı, roller, ortamlar, raporun hedef kitlesi ve düzeltme sonrası retest ihtiyacı süreyi ve teklifi belirler.',
    scope: [
      { title: 'İncelenecek ürün ve ortam', detail: 'Hangi uygulamayı, API sürümünü ve kullanıcı rollerini test edeceğimizi yazılı olarak belirleriz. Kapsam dışı alanları da listeleriz.' },
      { title: 'Authorization ve business logic', detail: 'Her rolün hangi işlemleri yapabildiğini ve farklı müşterilerin verilerinin birbirinden nasıl ayrıldığını inceleriz.' },
      { title: 'Düzeltmelerin doğrulanması', detail: 'Bulguları mühendislik ekibi için önceliklendiririz. Retest kapsamdaysa üzerinde anlaşılan düzeltmelerin durumunu kaydederiz.' },
    ],
    deliverables: ['Ürün ve güvenlik ekipleri için yönetici özeti', 'Her bulgunun işinize etkisini, önceliğini ve önerilen düzeltmeyi gösteren teknik rapor', 'Kapsama alınan düzeltmeler için retest kaydı'],
    questions: [
      { question: 'Müşterimiz pentest raporu istiyor. Teklif isterken ne belirtmeliyiz?', answer: 'Müşterinizin istediği ürün sürümünü, ortamı, test kapsamını ve belge biçimini paylaşın. Varsa zorunlu test standardını, akreditasyon koşulunu ve paylaşım tarihini baştan bildirin.' },
      { question: 'Production ortamında test yapılabilir mi?', answer: 'Production ortamını ancak açıkça onay vermeniz ve test sınırlarını birlikte belirlememiz hâlinde kapsama alırız. Test hesaplarına ait bilgileri hangi güvenli kanaldan paylaşacağınızı önceden kararlaştırırız.' },
    ],
    guide: { path: '/tr/web-api-guvenlik-incelemesi/', label: 'Web ve API güvenlik incelemesi kapsam rehberi' },
  },
  'ai-security-review': {
    slug: 'yapay-zeka-guvenlik-testi',
    searchContext: 'LLM ve RAG',
    trigger: 'Bir AI özelliğini kullanıma açmadan önce',
    result: 'Yayın öncesi kontrol listesi',
    description: 'LLM tabanlı asistanınızın hangi belgelere erişebildiğini ve bağlı araçlarla hangi işlemleri yapabildiğini inceleriz. İnsan onayı gereken adımları belirleriz.',
    fit: 'Müşteri verilerini kullanan bir özellik geliştiren, belgelerden yanıt üreten bir asistan tasarlayan veya AI agent’ları iş sistemlerine bağlayan ekipler için uygundur.',
    brief: 'İş akışını, hedef kullanıcıları, veri türlerini, bağlı araçları ve yayın tarihinizi özetleyin.',
    quoteFactors: 'İş akışı sayısı, bağlantılar, veri sınırları ve yayına çıkış koşulları değerlendirme kapsamını ve süreyi belirler.',
    scope: [
      { title: 'RAG ve belge erişimi', detail: 'Her workspace için hangi kullanıcıların hangi belgeleri ve kaynak bağlantılarını görebildiğini inceleriz.' },
      { title: 'AI agent izinleri ve insan onayı', detail: 'AI agent’ın her araçta hangi işlemleri yapabileceğini ve hangi adımlarda kimden onay alması gerektiğini belirleriz.' },
      { title: 'Veri akışı ve yayın kararı', detail: 'Verilerin hangi sistemler arasında aktarıldığını inceleriz. Pilot uygulamadan ve genel kullanıma geçmeden önce yapılacak kontrolleri belirleriz.' },
    ],
    deliverables: ['Mimari ve veri akışındaki yetki sınırlarının özeti', 'Öncelik sırasına göre bulgular ve kontrol önerileri', 'Yayın kararı için doğrulama ölçütleri ve kontrol listesi'],
    questions: [
      { question: 'Hazır bir model API’si kullanıyorsak inceleme neyi kapsar?', answer: 'İncelemede ürününüzün modele verdiği veriler, kaynak erişimleri, bağlı araçlar ve kullanıcı izinleri ele alınabilir. Hangi iş akışlarının kapsamda olduğunu birlikte belirleriz.' },
      { question: 'İlk görüşmede production verisi paylaşmalı mıyız?', answer: 'İlk görüşmede veri türleri, örnek iş akışları ve rol sınırlarının özeti yeterlidir. Hassas kayıtlar veya erişim bilgileri gerekirse güvenli bir paylaşım kanalı belirleriz.' },
    ],
    guide: { path: '/tr/yapay-zeka-guvenlik-incelemesi/', label: 'Yapay zekâ güvenlik incelemesi kapsam rehberi' },
  },
  'external-attack-surface-management': {
    slug: 'dis-saldiri-yuzeyi-yonetimi',
    searchContext: 'Envanter ve izleme',
    trigger: 'Altyapı değişikliği veya şirket satın alımı sonrasında',
    result: 'Varlık envanteri ve risk kaydı',
    description: 'İnternete açık alan adlarını ve servisleri listeler, sorumlu ekipleri belirleriz. Öncelikli riskleri raporlar, gerekirse düzenli izleme planı hazırlarız.',
    fit: 'Altyapısını taşıyan, bir şirket satın alan veya ekiplerini yeniden düzenleyen kuruluşların hangi servisten kimin sorumlu olduğunu belirlemesine yardımcı olur.',
    brief: 'İlgili iş birimlerini, bildiğiniz alan adlarını ve son değişiklikleri listeleyin. Tek seferlik inceleme mi yoksa düzenli izleme mi istediğinizi belirtin.',
    quoteFactors: 'Varlık sayısı, sahiplik doğrulama ihtiyacı ve izleme sıklığı süreyi ve teklifi belirler.',
    scope: [
      { title: 'Başlangıç envanteri', detail: 'Onayladığınız alan adlarını ve internete açık servisleri inceleriz. Sorumlusu henüz belirlenmemiş varlıkları ayrı gösteririz.' },
      { title: 'Risk ve sahiplik', detail: 'Doğrulanan riskler, sorumlular ve çözüm önerileriyle kaydedilir.' },
      { title: 'Düzenli izleme seçeneği', detail: 'İlk incelemeden sonra hangi değişiklikleri ne sıklıkta izleyeceğimizi ve kime bildireceğimizi birlikte belirleyebiliriz.' },
    ],
    deliverables: ['Kapsamdaki varlıklar ve bilinen sahipleri', 'Önceliklendirilmiş risk kaydı ve iyileştirme önerileri', 'Başlangıç raporu ve ekiple değerlendirme görüşmesi'],
    example: {
      title: 'Altyapı taşıması sonrası örnek envanter kaydı',
      context: 'Müşterilerin hizmet durumunu izlediği sayfa yeni bir platforma taşındı. Eski servis hâlâ internete açık ve hangi ekibin kapatma kararı vereceği belirsiz.',
      outcome: 'Envanterde eski ve yeni servis ayrı tutulur. Platform ekibi yeni servisin trafiğini doğrular. Eski servisin sahibi, iş gerekçesini ve kapatma tarihini kayda geçirir. Sorumlu ekip bilinmiyorsa bu ekibi kimin, hangi tarihe kadar belirleyeceği kaydedilir.',
    },
    guide: { path: exposureGuideLanguageAlternates.tr, label: 'Dış saldırı yüzeyi yönetimi kapsam rehberi' },
    questions: [
      { question: 'Bir servisten hangi ekibin sorumlu olduğunu bilmiyorsak ne olur?', answer: 'Bu servisleri envanterde ayrıca gösteririz. Sorumlu ekibi bulmak için kiminle görüşeceğimizi birlikte belirleriz.' },
      { question: 'Düzenli izlemeyi daha sonra ekleyebilir miyiz?', answer: 'Evet. Başlangıç envanteri sonrasında izleme ihtiyacını ve değişikliklerin nasıl raporlanacağını ayrıca görüşebiliriz.' },
    ],
  },
  'secure-development-workshop': {
    slug: 'guvenli-yazilim-gelistirme-atolyesi',
    searchContext: 'Ekip eğitimi',
    trigger: 'Aynı güvenlik sorunları tekrarladığında',
    result: 'Uygulamalı atölye ve ekip kontrol listesi',
    description: 'Sık karşılaştığınız web ve API güvenliği sorunlarını ekibinizle birlikte ele alırız. Tasarım, code review ve sürüm onayı için bir kontrol listesi hazırlarız.',
    fit: 'Yayın öncesi güvenlik kontrollerini tutarlı hâle getirmek veya benzer web ve API sorunlarının tekrarını azaltmak isteyen mühendislik ekipleri için uygundur.',
    brief: 'Katılımcıların sayısını, görevlerini, tercih ettiğiniz oturum biçimini ve üzerinde durmak istediğiniz güvenlik konularını paylaşın.',
    quoteFactors: 'Katılımcı sayısı, teknik düzey, seçilen konular ve materyalin özelleştirilmesi çalışma süresini ve teklifi belirler.',
    scope: [
      { title: 'Öğrenme hedefleri', detail: 'Ekibin atölye sonunda hangi teknik kararları ortak ölçütlerle vereceğini belirleriz.' },
      { title: 'Uygulamalı senaryolar', detail: 'Eğitim ortamında ekibinizin web ve API iş akışlarına uygun örnekler üzerinde çalışırız.' },
      { title: 'Projeye aktarım', detail: 'Katılımcılar için yayın öncesinde ve code review sırasında uygulanabilecek kontroller oluştururuz.' },
    ],
    deliverables: ['Katılımcı rollerine göre planlanmış atölye', 'Ekip için uygulanabilir güvenlik kontrol listesi', 'Takip çalışmaları için öneriler'],
    example: {
      title: 'Atölye örneği · API yetki kontrolleri',
      context: 'Geliştirme ekibi yeni API özelliklerinde rol izinlerini farklı yöntemlerle değerlendiriyor. Atölyede ürün ekibi ve geliştiriciler erişim kurallarını ortak bir rol tablosunda ifade eder.',
      outcome: 'Ekip her pull request incelemesinde rol tablosunun güncel olup olmadığını ve testlerin beklenen izinleri doğrulayıp doğrulamadığını kontrol eder. Yayın sorumlusu hangi kanıtların inceleneceğini ve istisnaları kimin onaylayacağını belirler.',
    },
    guide: { path: workshopGuideLanguageAlternates.tr, label: 'Güvenli yazılım geliştirme atölyesi kapsam rehberi' },
    questions: [
      { question: 'Kendi ürünümüzden örnek kullanabilir miyiz?', answer: 'Kapsam görüşmesinde hassas bilgi içermeyen konuları veya örnekleri paylaşabilirsiniz. Atölye içeriğini bu örneklerden yararlanarak planlayabiliriz.' },
      { question: 'Atölyenin dili ve oturum biçimi nasıl belirlenir?', answer: 'İlk görüşmede katılımcıların tercihlerini sorarız. Atölyenin dilini, içeriğini ve oturumların nasıl yürütüleceğini teklifte belirtiriz.' },
    ],
  },
};

export function turkishOfferPath(offer: TurkishOffer) {
  return `/tr/hizmetler/${offer.slug}/`;
}
