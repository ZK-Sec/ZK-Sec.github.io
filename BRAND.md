# Zero Knowledge Security · Kesit

Kesit çizimi, bir güvenlik incelemesinin üç aşamasını anlatır. İlk görünüm kapsamı, ikinci görünüm bulguyu, üçüncü görünüm düzeltmenin doğrulanmasını gösterir. APP-01 kurgusal bir örnektir. Örnek raporda bağımsız doğrulama hâlâ beklenir.

## Renkler

| Kullanım | Renk | CSS |
| --- | --- | --- |
| Sayfa zemini | #F7F8F6 | --paper |
| Başlık, metin, ana düğme ve rapor bandı | #131F33 | --ink |
| Teknik çizim ve klavye odağı | #234984 | --signal |
| Logo çizgisi, sıra numarası ve seçili bölüm | #BB4025 | --accent |
| Açıklamalar | #465568 | --text-muted |

Ana düğmede açık renkli yazı kullanın. Koyu rapor bandında klavye odağını açık renkli çerçeveyle gösterin. Durum bilgisini her zaman metinle de verin. Tüm arayüz renkleri brand.css dosyasındadır.

## Logo ve tipografi

Açık zeminde brand-mark.svg kullanın. Logonun 101 × 72 oranını koruyun. Koyu zeminlerde tek renk beyaz sürümü kullanın. Küçük tarayıcı simgeleri için favicon dosyalarını seçin.

Başlıklarda ve gövde metninde Helvetica Neue, Arial veya sistemin sans-serif yazı tipini kullanın. Monospace yazı tipini teknik etiketlere, sıra numaralarına ve rapor kodlarına ayırın.

## İçerik ve görseller

Türkçe metinde hizmet adlarını ve teknik terimleri İngilizce koruyun. Önce hangi kararın verileceğini, ardından kararı destekleyen bulguyu ve doğrulama adımını açıklayın. Müşteri verisi içermeyen örnekleri açıkça işaretleyin.

Ana sayfa paylaşım görsellerinde açık zemin ve teknik çizimi, hizmet ve rehberlerde koyu zemin ve eğik çizgileri kullanın. Paylaşım görselleri 1200 × 630 pikseldir. Projede içerik veya renkler değiştiğinde `npm run assets:social` komutuyla görselleri yeniden üretin.

## Marka konumlandırması ve yayın standardı

- **Marka adı:** Zero Knowledge Security. Görsel işaret 0K; resmi şirket unvanı Zero Knowledge Teknoloji Anonim Şirketi. Kanonik adres: https://www.zeroknowledges.com/.
- **Kategori ve alıcı:** Bağımsız ürün güvenliği danışmanlığı; SaaS ürün, mühendislik ve güvenlik ekipleri. Satın alma tetikleyicileri: yeni sürüm ve kurumsal müşteri güvenlik değerlendirmesi.
- **Ana uzmanlık:** Web/API penetration testing ve AI application security review. EASM ve secure development workshops tamamlayıcı tanımlı hizmetlerdir. Threat intelligence, digital risk monitoring, altyapı, cloud, audit readiness ve recruitment ayrı kapsamlanır; ana marka iddiası değildir.
- **Teslimat vaadi:** Yazılı kapsam, önceliklendirilmiş bulgular, düzeltme önerileri ve ancak teklif kapsamındaysa bağımsız retest. Garanti, akreditasyon, 7/24 izleme veya müşteri kabulü vaat etmeyin.
- **Güven kanıtı:** Kurucunun kamuya açık araştırma kayıtları ile şirketin gerçek müşteri referanslarını ayırın. Örnek raporları kurgusal olarak tanımlayın; eski işverenleri veya araştırma bildirimi yapılan kuruluşları müşteri gibi sunmayın.
- **Coğrafya:** İstanbul, Türkiye şirket kayıt yeri; hizmetler dünya genelinde uzaktan, İngilizce ve Türkçe sunulur. Kurucunun ikamet yeri veya telefon ülke kodu şirket merkezinin kanıtı değildir.
- **Tek metin kaynağı:** EN/TR ana mesaj, sayfa açıklaması ve kısa tanım `src/lib/identity.ts` içinde tutulur. HTML, yapılandırılmış şirket verisi, AI metin dizini ve sosyal profiller aynı kategori ve alıcıyı ifade etmelidir.

### Dış profillerde kullanılacak metinler

**Company tagline (EN):** Independent web & API penetration testing and AI application security for SaaS teams.

**Company about (EN):** Zero Knowledge Security helps SaaS teams worldwide prepare for releases and enterprise customer reviews with independent web and API penetration testing and AI application security reviews. We also help teams manage external exposure and strengthen secure development practices. Engagements are scoped in writing, with prioritized findings, remediation guidance and follow-up verification when agreed. We work remotely in English and Turkish. Registered in Istanbul, Türkiye.

**Company about (TR):** Zero Knowledge Security, SaaS ekiplerinin yeni sürüm ve kurumsal müşteri güvenlik değerlendirmelerine hazırlanmasına bağımsız web ve API sızma testleri ve yapay zekâ uygulama güvenliği incelemeleriyle yardımcı olur. Saldırı yüzeyi yönetimi ve güvenli yazılım geliştirme atölyeleri tamamlayıcı hizmetlerdir. Kapsam, raporlama ve varsa tekrar test şartları yazılı teklifte netleştirilir. Dünya genelinde Türkçe ve İngilizce uzaktan hizmet sunar.

**Founder professional headline (EN):** Founder, Zero Knowledge Security | Application & Product Security

**Founder experience description (EN):** Founded Zero Knowledge Security to help SaaS teams scope independent web and API penetration tests and AI application security reviews before releases and enterprise customer reviews. My background includes application security research and product security engineering. Public research records: https://www.zeroknowledges.com/mithat-gogebakan/.

### Dışarıdan marka kontrolü — 28 Aralık 2026

| Kanal | Kamuya açık gözlem | Aksiyon |
| --- | --- | --- |
| [LinkedIn şirket](https://www.linkedin.com/company/zero-knowledge-security/) | Arama indeksinde eski genel offensive security / red teaming / threat intelligence metni vardı. Yetkili panelde daha güncel SaaS metni bulundu. | 28 Aralık: slogan ve About kaydedildi; ziyaretçi görünümünde slogan doğrulandı. Red Teaming etiketi kaldırıldı. |
| [LinkedIn kurucu](https://cz.linkedin.com/in/mgogebakan/en) | Arama indeksinde eski garanti çağrışımı. Canlı TR profilde SaaS odaklı web/API/AI incelemeleri ve Gallipoli kimliği mevcut. | EN ve deneyim metnini ayrı ayrı doğrula; diğer profesyonel kimlikleri koru. |
| [Crunchbase](https://www.crunchbase.com/organization/zero-knowledge-security) | Genel güvenlik danışmanlığı ve incident response, ZKS kısaltması ve farklı e-posta | 28 Aralık: bağımsız web/API/AI tanımı, yasal unvan, kanonik web adresi ve kurumsal e-posta kaydedildi; güncel ziyaretçi görünümü doğrulandı. |
| [Prospeo](https://prospeo.io/c/zero-knowledge-security) | Eski LinkedIn metni, doğrulanmamış gelir tahmini | Ana kaynağı güncelle, dizinden yeniden tarama veya düzeltme iste |
| [Clutch](https://clutch.co/profile/zero-knowledge-security), [TechBehemoths](https://techbehemoths.com/company/zero-knowledge-security) | Konumlandırma büyük ölçüde uyumlu; kamuya açık müşteri yorumu görünmüyor | 28 Aralık: iki platformda slogan ve özgün hizmet açıklamaları kaydedildi; ziyaretçi açıklamaları doğrulandı. Yalnızca izinli gerçek müşteri yorumu talep et. |
| [SecWaypoint](https://secwaypoint.com/company/zero-knowledge-security), [cybersecuritycompanies.io](https://cybersecuritycompanies.io/companies/zero-knowledge-security) | Dört tanımlı hizmetle büyük ölçüde uyumlu | Kısa tanımı ve kanonik adresi eşitle |
| Çalışan sayısı | Dizinlerde 1–10, 10–49 ve 1–50 gibi farklı aralıklar | 28 Aralık: şirket sahibi 10 çalışanı doğruladı. Kesin alanlarda 10; LinkedIn 2–10, Crunchbase 1–10, Clutch ve TechBehemoths 10–49 aralıkları 10’ı kapsar. |

Arama motoru görünümleri, yetkili paneldeki güncel metinden farklı olabilir. LinkedIn, Clutch, TechBehemoths ve Crunchbase şirket değişiklikleri kaydedildi ve ziyaretçi görünümü kontrol edildi. Diğer öneriler henüz tamamlanmış sayılmaz. Her değişiklik için kayıt ve güncel ziyaretçi görünümü kontrolü yapın; arama indeksinin yenilenmesini ayrı ölçün.

### Yayın Quality standardı

Her sürümde EN/TR görünür içerik, şirket JSON kaydı, paylaşım açıklamaları ve birincil araştırma kanıtları bağımsız olarak derlenmiş HTML üzerinden `python3 scripts/check-brand.py` ile kontrol edilir. Sosyal görsellerin yeniden üretimi, tarayıcı kabul testleri ve canlı URL doğrulaması ayrı geçiş şartlarıdır. Arama indeksleme veya AI tavsiye sıralaması bu testin sonucu değildir.
