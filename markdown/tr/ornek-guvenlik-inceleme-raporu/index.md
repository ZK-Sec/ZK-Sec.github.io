Canonical: https://www.zeroknowledges.com/tr/ornek-guvenlik-inceleme-raporu/
Language: tr

# Örnek güvenlik raporu ve yönetici özeti

Bu kurgusal rapor, bir SaaS ürününün sınırlı sayıda müşteriye açılması için gereken kontrolleri gösterir. Yönetici özetinde yayın önerisini, teknik bulguda ise düzeltmenin nasıl doğrulanacağını görebilirsiniz.

[Zero Knowledge Security](https://www.zeroknowledges.com/tr/hakkimizda/) 11 Aralık 2026 Güncellendi 13 Aralık 2026

ZKS / WS-26-12 · v1.0

## Güvenlik incelemesi ve örnek teslimatlar

15 sayfa · Kurgusal veriler · 13 Aralık 2026

[Tam raporu indir (PDF)](https://www.zeroknowledges.com/sample-report-tr.pdf)

[](https://www.zeroknowledges.com/sample-report-tr.pdf)

[Müşteriye sunulacak özet · 1 sayfa (PDF)](https://www.zeroknowledges.com/customer-summary-tr.pdf) [Düzenlenebilir eylem kaydı (CSV)](https://www.zeroknowledges.com/action-register-tr.csv)

## Raporu bölüm bölüm okuyun

İlk dokuz bölüm aynı yayın kararını izler. Sonraki örnekler farklı çalışmaların çıktılarını gösterir.

### s. 2 Sınırlı yayını erteleyin

01 / YÖNETİCİ ÖZETİ

Test ortamında uygulama ve API, bir değişikliği kimin onaylayabileceği konusunda farklı kararlar veriyor. Mühendislik ekibi düzeltmeyi hazırladı. Bağımsız doğrulama henüz yapılmadı.

| Karar | Gerekli kanıt | Karar sahibi |
| --- | --- | --- |
| Sınırlı yayın | RC 2.4.1 üzerinde APP-01 doğrulaması ve yüklenen sürümün teyidi | Yayın sorumlusu |
| Genel yayın | Sınırlı yayın koşulları ve OPS-02 için görev dağılımının teyidi | Ürün direktörü |
| Müşteriye bilgi | Kapsam ve güncel durumu gösteren onaylı özet | Müşteri güvence sorumlusu |

### İş etkisi

Bir üye yalnızca yöneticinin onaylayabileceği bir değişikliğe onay verebilir. Bu durum müşterinin görev ayrımını zayıflatır. Örnekte canlı ortamda bir olay yaşandığına veya müşteriler arası erişime ilişkin kanıt yok.

### Beklendiği gibi çalışan kontroller

İki çalışma alanında da web arayüzü rol kurallarına uyuyor. Yönetici her iki kanalda da beklenen onayı verebiliyor. Tutarsızlık üye rolünde görülüyor.

### Sonraki karar

Yayın sorumlusu 16 Aralık’ta bağımsız sonucu ve sürümü kontrol ederek kararı kayda geçirecek. İnceleme gecikirse yayın beklemede kalacak.

### 02 KAYIT / 01 YÜKSEK / 01 ORTA

İki kayıt da açık. APP-01 pilotu, OPS-02 ise genel kullanıma geçişi etkiliyor.

[PDF sayfasını aç 2 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=2)

### s. 3 Kapsam ve belge yönetimi

02 / ÇALIŞMA KAYDI

WS-26-12 kurgusal bir SaaS sürümünü ele alır. Ürün sorumlusu sınırlı yayın kararı için görüş istedi. İnceleme dönemi 7–11 Aralık 2026.

| Kayıt | Üzerinde anlaşılan sınır |
| --- | --- |
| Ürün | Web uygulaması ve ilgili API üzerinden çalışma alanı değişikliğinin onayı, RC 2.4 |
| Ortam | A ve B adlı iki yapay çalışma alanından oluşan yalıtılmış test ortamı |
| Roller | Her alanda üye, yönetici ve destek gözlemcisi |
| Girdiler | RP-03 rol politikası, DL-09 karar kaydı ve OP-12 işletim prosedürü |
| Kapsam dışı | Canlı ortam, ödeme, dış sağlayıcılar, altyapı, kaynak kodu ve yük testleri |
| Takip | 12 Aralık’ta RC 2.4.1 hazır olarak bildirildi. Bağımsız sonuç henüz yok. |

### Sürüm geçmişi

11 Aralık · v0.9 · İnceleme sorumlusu ilk gözlemleri kaydetti. 13 Aralık · v1.0 · Kalite sorumlusu kapsamı, kayıt kodlarını ve karar metnini kontrol etti. Mühendislik bildirimi yalnızca eylem kaydını değiştirdi.

### Dağıtım modeli

Gerçek bir çalışmada teknik kayıt mühendislik ekibinde kalır. Müşteriye gidecek özeti yayın sorumlusu onaylar. Paylaşım öncesinde alıcılar, erişim süresi ve silme tarihi belirlenir.

### KAMUYA AÇIK ÖRNEK

Tarihler, kodlar, gözlemler ve kararlar kurgusaldır. Hiçbir kişi veya kurum örnek sonuçları imzalamamış veya onaylamamıştır.

[PDF sayfasını aç 3 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=3)

### s. 4 Yöntem ve öncelik ölçütleri

03 / İNCELEME TASARIMI

İncelemeyi yapan kişi, belirlenen rol politikasını kayıtlı kararlarla karşılaştırdı. Amaç farkın yayın kararına etkisini açıklamaktı. Örneklem olay sıklığını tahmin etmeye uygun değildir.

| Aşama | Girdi | Karar veya çıktı |
| --- | --- | --- |
| Tanım | RP-03 ve yayın kapsamı | Her rol için beklenen karar ürün ekibiyle belirlendi. |
| Karşılaştırma | DL-09 kararları | 12 gözlem rol, alan ve kanalla eşleştirildi. |
| Değerlendirme | Mühendislik görüşü | Gözlenen farklar ile olası nedenler ayrıldı. |
| Öncelik | İş biriminin görüşü | Etki ve ilgili yayın aşaması belirlendi. |
| Tekrar kontrol | Yeni sürüm ve kanıt | İlk kayıt korunarak ayrı bir sonuç eklenecek. |

### Önem düzeyi

Kritik, acil müdahale gerektiren yaygın zararı ifade eder. Yüksek, temel bir müşteri kontrolünün çalışmayabileceğini gösterir. Orta, geçici önlemi bulunan önemli bir operasyon açığıdır. Düşük, doğrudan etkisi sınırlı bir sorundur.

### Güven ve sınırlar

Kayıtlı fark bir bulguyu destekler. Yalnızca bilgi eksikliği varsa konu açık soru olarak kalır. Bu nitel sınıflandırma belirtilen koşullardaki etkiyi anlatır ve CVSS puanı üretmez.

### YORUM SINIRI

Uyum yalnızca örnekteki kararı kapsar. Bu çalışma sertifika, mevzuat görüşü, kapsamlı sızma testi veya geleceğe yönelik güvence sağlamaz.

[PDF sayfasını aç 4 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=4)

### s. 5 Kapsam ve gözlenen sonuçlar

04 / KANIT DİZİNİ

Bir onay kararı için iki çalışma alanı, üç rol ve iki kanalda toplam 12 gözlem kaydedildi. Her satır A ve B alanlarından birer gözlemi özetliyor.

| Rol | Kanal | Beklenen | Gözlenen A / B |
| --- | --- | --- | --- |
| Üye | Web | Ret | Ret / ret |
| Üye | API | Ret | İzin / izin |
| Yönetici | Web | İzin | İzin / izin |
| Yönetici | API | İzin | İzin / izin |
| Destek | Web | Ret | Ret / ret |
| Destek | API | Ret | Ret / ret |

### Sonuç nasıl okunmalı?

On gözlem beklentiyle uyumlu. İki fark aynı rol ve kanala ait olduğu için APP-01 altında birleştirildi. Bu sayı güvenlik puanı değildir. Yönetici işlemlerinin izlenmesi ayrıca belge üzerinden incelendi.

### Kanıt kayıtları

E-01 · Onaylı RP-03 rol tablosu, 7 Aralık. E-02 · DL-09 içinden hassas alanları çıkarılmış RC 2.4 sonuçları, 9 Aralık. E-03 · OP-12 görev devri notları, 10 Aralık. E-04 · Mühendislik değişiklik bildirimi, 12 Aralık.

### KAPSAM SINIRI

Tablo tek iş kararını kapsar. Diğer işlemler, gerçek müşteri kayıtları, çalışma alanları arasındaki davranışlar ve canlı ortam ayarları incelenmedi.

[PDF sayfasını aç 5 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=5)

### s. 6 Onay izinlerinde tutarsızlık

05 / APP-01 / YÜKSEK

Üye bir çalışma alanı değişikliğine onay verememeli. Web arayüzündeki kayıt bu kuralla uyumlu. Aynı rol için API kararı iki örnek alanda da farklı.

| Kanıt alanı | Kayıt |
| --- | --- |
| Referans | E-01 ve E-02 · 9 Aralık · test ortamı RC 2.4 |
| Beklenen karar | RP-03 uyarınca yalnızca yönetici değişikliği onaylayabilir. |
| Gözlenen fark | A ve B alanlarında API üzerinden üye onayına izin verildiği kaydedildi. |
| İş sonucu | Müşterinin görev ayrımı kuralı etkisiz kalabilir. |
| Sorumlu ve hedef | Ürün mühendisliği · sınırlı yayın öncesi · 15 Aralık |

### Mühendislik yanıtı

İki kanalda aynı onaylı yetki politikasını uygulayın. Politika değişikliklerine tek sorumlu atayın ve rol tablosunu yayın kontrollerine ekleyin. Uygulama düzeyindeki kesin neden henüz doğrulanmadı.

### Kabul ölçütü

Bağımsız incelemeyi yapan kişi, yöneticinin meşru erişimi dahil 12 sonucun RC 2.4.1 üzerinde RP-03 ile uyumunu doğrulamalı. Sürüm, inceleyen kişi, tarih ve açıklanamayan farklar saklanmalı.

### BAĞIMSIZ DOĞRULAMA BEKLENİYOR

E-04 yalnızca düzeltmenin hazır olduğunu bildiriyor. Eksik sonuç, farklı sürüm veya giderilmemiş uyumsuzluk varsa APP-01 açık kalır.

[PDF sayfasını aç 6 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=6)

### s. 7 Mesai dışı görev devri eksik

06 / OPS-02 / ORTA

Yönetici işlemleri kaydediliyor. Ancak çalışma alanı onaylarını normal destek saatleri dışında kimin inceleyeceği işletim prosedüründe belirtilmiyor.

| Kanıt alanı | Kayıt |
| --- | --- |
| Referans | E-03 · OP-12 · 10 Aralık tarihli görev devri |
| Beklenen | Belirlenen her olay için asıl sorumlu, yedek sorumlu ve bildirim yolu |
| Gözlenen | Gündüz nöbetçisi belli. Hafta sonu için yedek görevli atanmamış. |
| İş sonucu | Şüpheli bir yönetici işlemi sonraki iş gününe kadar incelenmeyebilir. |
| Sorumlu ve hedef | Platform operasyonları · genel yayın öncesi · 18 Aralık |

### Geçici düzenleme

APP-01 kapanırsa pilotu personelin görevde olduğu saatlerle sınırlayın. Nöbetçi yönetici günlük onay özetini inceleyerek görev devrini kaydetsin. Bu önlem genel yayın kararıyla sona erer.

### Kapanış için gerekenler

OP-12’yi güncelleyin. İki görevlinin de kabulünü kaydedin ve örnek bir mesai dışı görev devri gerçekleştirin. Zamanı, teslim teyidini ve bildirim kararını saklayın. Sonucu operasyon sorumlusu incelemeli.

### AÇIK / İŞLEM GEREKİYOR

Yalnızca nöbet çizelgesini yayımlamak yeterli değildir. Görev dağılımı sağlanamazsa ürün direktörü genel yayını ertelemeli.

[PDF sayfasını aç 7 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=7)

### s. 8 Eylem kaydı ve takvim

07 / TESLİMAT YÖNETİMİ

Aşağıdaki tarihler Aralık 2026 planına aittir. Hedef tarihi tek başına işin yapıldığını kanıtlamaz. Uygulama ve kapanış kanıtlarını ayrı tutun.

| Tarih | Eylem | Sorumlu | Durum |
| --- | --- | --- | --- |
| 11 Ara | APP-01 ve OPS-02 kaydı | İnceleme lideri | Kaydedildi |
| 12 Ara | RC 2.4.1 hazırlığı | Mühendislik | Hazır bildirildi |
| 15 Ara | APP-01 doğrulaması | Bağımsız inceleyen | Bekliyor |
| 16 Ara | Sınırlı yayın kararı | Yayın sorumlusu | Ertelendi |
| 18 Ara | OPS-02 görev devri | Operasyon lideri | Açık |
| 21 Ara | Genel yayın kararı | Ürün direktörü | Ertelendi |

### Bağımlılıklar

Yayın sorumlusu inceleme için zaman ayırmalı ve RC 2.4.1 ile yüklenecek sürümün eşleştiğini doğrulamalı. Sürüm değişirse karşılaştırmayı eksik işaretleyin ve yenilenecek kanıtları belirleyin.

### İstisna süreci

İş gerekçesini, etkilenen müşterileri, kalan etkiyi, geçici önlemleri, karar sahibini ve bitiş tarihini kaydedin. Risk kabulünü ayrı bir sonuç olarak gösterin. Bu örnekte onaylanan istisna yok.

### DEVİR

Üst kayıt olarak WS-26-12 kodunu kullanın. Her değerlendirme sonrasında eylem kaydını güncelleyin ve önceki sürümü karşılaştırma için saklayın.

[PDF sayfasını aç 8 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=8)

### s. 9 Bağımsız doğrulama kaydı

08 / TAKİP

Bu tablo 13 Aralık itibarıyla takip durumunu gösterir. Yeni davranış ayrı bir incelemede belgelenene kadar ilk gözlem geçerliliğini korur.

| Alan | APP-01 | OPS-02 |
| --- | --- | --- |
| Değişiklik | RC 2.4.1 test ortamında hazır | OP-12 güncellemesi istendi |
| Mevcut kanıt | E-04 değişiklik bildirimi | E-03 ilk prosedür |
| Beklenen kanıt | Yeni karar tablosu ve sürüm kodu | Güncel çizelge ve devir kaydı |
| Sorumlu | Bağımsız inceleyen | Operasyon lideri |
| Sonuç | Bekliyor | Açık |
| İnceleme tarihi | Henüz yapılmadı | Henüz yapılmadı |

### Kapanış terimleri

Doğrulandı, belirlenen sürümde tüm ölçütlerin sağlandığını gösterir. Kısmi, kapsamın bir bölümünün eksik olduğunu anlatır. Çözülmedi, sorunun sürdüğünü belirtir. Ertelendi durumunda yeni inceleme tarihi gerekir.

### Karar kaydı

Her maddeye inceleyen kişinin rolünü, tarihi, kanıt kodlarını, sonucu ve kalan sınırlamaları ekleyin. Yayın sorumlusu canlı sürümü ve yayın kararını ayrıca kaydeder.

### ONAY VERİLMEDİ

Bağımsız kapanış, canlıya geçiş veya risk kabulü kaydı yoktur. Bu örnek tamamlanmış bir çalışmanın kanıtı olarak kullanılamaz.

[PDF sayfasını aç 9 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=9)

### s. 10 Müşteriye sunulacak özet

09 / DIŞ İLETİŞİM

Bağımsız güvenlik incelemesi hakkında bilgi isteyen satın alma ekibine örnek yanıt. Bu bölüm teknik uygulama ayrıntılarını ve iç kanıt kodlarını içermez.

### İncelemenin kapsamı

7–11 Aralık tarihli inceleme, test ortamındaki çalışma alanı uygulaması ve ilgili API üzerinden değişiklik onayını kapsadı. Yapay veriler kullanıldı. Canlı altyapı, ödeme sistemleri ve üçüncü taraf hizmetler kapsam dışı kaldı.

### 13 Aralık itibarıyla durum

Ürün ekibi erişim kontrolü düzeltmesini hazırladı. Bağımsız doğrulama henüz yapılmadı. Yayın sorumlusu bu kanıt gelene kadar sınırlı yayını bekletiyor.

### Sonraki adım

Müşteri güvence sorumlusu takip incelemesinden sonra güncel durumu bildirecek. Genel yayın öncesinde operasyon görevlerinin de teyit edilmesi gerekiyor.

| Paylaşım öncesi | Gereken karar |
| --- | --- |
| Alıcı | Alıcıyı ve özetin talebi karşılayıp karşılamadığını teyit edin. |
| Yetki | Yayın sorumlusundan onay alın ve güvenli teslim kanalını belirleyin. |
| Geçerlilik | Kapsam, sürüm veya doğrulama durumu değişirse özeti yenileyin. |

### YALNIZCA ÖRNEK

Sayfa kurgusal bir ürünü anlatır. Uygunluk yazısı, sertifika veya bir tedarikçinin değerlendirmeyi geçtiğine dair belge olarak kullanılamaz.

[PDF sayfasını aç 10 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=10)

### s. 11 Destek asistanı pilotu

YAPAY ZEKÂ / AYRI ÖRNEK

AI-26-04 · Müşteri pilotunu erteleyin. Asistan çalışma alanındaki belgeleri özetliyor ve destek talebi taslağı hazırlıyor. İki kabul kararı için kanıt eksik.

| Veri akışı | Sınır | Gerekli kanıt |
| --- | --- | --- |
| 1 İstek | Kullanıcıdan çalışma alanına | Kimlik ve onaylı alan bilgisi |
| 2 Getirme | Çalışma alanından belge dizinine | Her rolün belge izinleri |
| 3 Yanıt | İzinli metinden modele ve arayüze | Yanıt, alıntı ve önizlemede onaylı kaynaklar |
| 4 Taslak | Asistandan talep kuyruğuna | Taslak sürümü ve başlatan kişi |
| 5 Gönderim | İnsan onayından talep hizmetine | Onaylayan, taslak kodu ve gönderim eşleşmesi |

### Kapsam ve varsayımlar

Örnek, yapay belgeler ve test kuyruğu kullanan uygulama entegrasyonunu kapsar. Model sağlayıcısının altyapısı, eğitim süreci ve canlı veri saklama ayarları incelenmedi.

### Veri işleme kararı

Müşteri içeriği pilota girmeden önce gizlilik sorumlusu izinli veri türlerini ve saklama koşullarını doğrulamalı. Karar kaydedilene kadar yapay veri kullanın.

### PİLOT BEKLEMEDE

Ürün sorumlusu sonraki sayfadaki iki kaydı incelemeli. Kanıt eksikliği tek başına yetkisiz erişim veya gönderim olduğunu göstermez.

[PDF sayfasını aç 11 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=11)

### s. 12 Yayın öncesi iki karar

YAPAY ZEKÂ / KABUL KAYDI

Pilot sorumlusu belge izinlerini ve insan onayını gösteren kanıtları incelemeli. Bir yanıtın doğru olması, alıntı ve önizlemelerin aynı izin sınırına uyduğunu göstermez.

| Madde | Mevcut kanıt | Eksik çalışma |
| --- | --- | --- |
| AI-01 | Bir üye rolü için yapay yanıt örneği | Alıntı ve önizlemelerde rol tablosu tamamlanmamış |
| AI-02 | Test kuyruğundaki taslak geçmişi | Onay ve gönderim kayıtları eşleştirilmemiş |

### AI-01 / Uygulama ekibi

Kaynak izinleri tutarsızsa müşteri başka bir kitleye ait bilgi görebilir. Belirlenen her alan ve rol için izinli kaynak listesini yanıt, alıntı ve önizlemelerle karşılaştırın. Farkları kaydedin.

### AI-02 / Entegrasyon ekibi

İnceleyenin onaylamadığı bir işlem gönderilebilir. Yetkili kişinin taslağın gönderilecek sürümünü onaylamasını sağlayın. Onay ve gönderim kodlarını birlikte saklayın. Değişen taslak için yeniden onay alın.

### Yeniden değerlendirme

Her iki madde de bekliyor. Onaylı yapılandırmayı, kaynak listesini, inceleyeni ve tarihi kaydedin. Model sürümü, belge bağlantıları, roller veya yazma izinleri değişirse ilgili kontrolleri yenileyin.

### KARAR SAHİBİ / ÜRÜN EKİBİ

Kanıt eksik hale gelirse pilotu durdurun. Devam etmeden önce sorumlu kişiyi ve müşteriye yapılacak bildirim kararını kaydedin.

[PDF sayfasını aç 12 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=12)

### s. 13 Geçiş sonrası varlık kaydı

VARLIK YÖNETİMİ / AYRI ÖRNEK

EXT-26-03 · Müşteri durum portalı taşındı. Eski hizmetin kamuya açık kalması gerekip gerekmediği belirlenmeli. Aşağıdaki envanter kayıtları kurgusaldır.

| Varlık | İşlev | Sorumlu | Karar |
| --- | --- | --- | --- |
| EXT-01 | Yeni durum portalı | Platform operasyonları | Korunacak |
| EXT-02 | Önceki durum portalı | Teyit edilmedi | Karar bekliyor |
| EXT-03 | Destek bilgi bankası | Müşteri desteği | Korunacak |

### İlk durum / 8 Aralık

Üç kaydın ikisinde sorumlu teyit edildi. Kayıtlar geçiş planına ve hizmet kataloğuna dayanır. Envanterin tüm açık sistemleri içerdiği veya güncel ağ erişiminin doğrulandığı varsayılamaz.

### Öncelikli işlem / EXT-02

Eski portal güncelliğini yitirmiş olay bilgisi sunabilir. Platform operasyonları 15 Aralık’a kadar destek ekibiyle bağımlılıkları ve hizmet sahibini teyit etmeli. Hizmeti sürdürme veya sonlandırma kararını kaydetmeli.

### Doğrulama ve sıklık

Kapatma için onaylı değişiklik kaydını ve müşterilerin yeni hizmete geçtiğine ilişkin teyidi saklayın. Hizmet sürecekse amacını, sorumlusunu ve inceleme tarihini yazın. Geçişte kayıtları haftalık karşılaştırın ve sahipsiz değişiklikleri geçiş liderine bildirin.

### İNCELEME DURUMU

Eski portal için karar açık. Geçiş sorumlusu, adı belirlenmiş bir hizmet sahibi kararı kaydedene kadar devri tamamlamamalı.

[PDF sayfasını aç 13 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=13)

### s. 14 Mühendislik karar atölyesi

ATÖLYE / AYRI ÖRNEK

EDU-26-02 · Mühendisler, inceleyenler ve ürün sorumluları için 90 dakikalık oturum. Ekip belirsiz bir rol gereksinimini gözden geçirilebilir bir yayın kararına dönüştürecek.

| Dakika | Etkinlik | Beklenen çıktı |
| --- | --- | --- |
| 00–15 | Kurgusal bir değişiklik talebini okuyun. | Kararı ve karar sahibini belirleyin. |
| 15–40 | Üye, yönetici ve destek rollerini karşılaştırın. | Talep ve onay yetkilerini netleştirin. |
| 40–65 | İkili gruplarla kabul ölçütlerini yazın. | Rol tablosu ve gerekli kanıtlar |
| 65–80 | Eksik sonucu tartışın. | Erteleme veya süreli ve onaylı istisna |
| 80–90 | Takibi planlayın. | Sorumlu ve incelenecek sonraki sürüm |

### Ekibin kontrol listesi

İzinli rol ve etkilenen çalışma alanı açık mı? Web ve API beklentileri uyumlu mu? Değişen davranışı kim doğrulayacak? Sonucu sürüme hangi kanıt bağlıyor?

### Benimsemeyi ölçün

Mühendislik lideri sonraki sürümde ilgili beş değişikliği seçer. Rol kararı, doğrulama bağlantısı ve onaylayanı olan kayıtları sayar. Pay ve paydayı birlikte bildirir. Bu örnekte sonuç varsayılmadı.

### EĞİTMEN NOTU

Yalnızca kurgusal kayıtlar kullanın. İki inceleyen farklı karara ulaşırsa alıştırmayı tamamlamadan önce kabul ölçütünü netleştirin.

[PDF sayfasını aç 14 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=14)

### s. 15 Teklif talebi ve değerlendirme

ALICI REHBERİ / SATIN ALMA

Çalışma başlamadan önce teslimatları belirleyin. Her sağlayıcıdan aynı kapsamı yanıtlamasını ve fiyatı veya tarihi değiştirebilecek varsayımları listelemesini isteyin.

| Teklif kalemi | Alıcının belirleyeceği konu | Sağlayıcının teyidi |
| --- | --- | --- |
| Karar | Yayın, müşteri talebi veya geçiş | İnceleyen kişi, tarihler ve sınırlar |
| Kapsam | Ürün sürümü, roller ve onaylı ortam | İş akışları, istisnalar ve bağımlılıklar |
| Teslimatlar | Teknik kayıt ve müşteri özeti | Biçim, dil, toplantı ve paylaşım hakları |
| Doğrulama | Gerekli düzeltmeler ve karar tarihi | Süre, ücret, kanıt ve sınırlar |
| Kapanış | Alıcı ve saklama ihtiyacı | Teslim kanalı, erişim süresi ve silme sorumlusu |

### Örnek talep

“Sınırlı yayın için karar vermemiz gerekiyor. Lütfen web uygulamasını ve API’yi birlikte fiyatlandırın. Bir takip incelemesinin ücretini ayrı gösterin. Müşteri özetini dahil edin ve ilk raporun mühendisliğe ne zaman ulaşacağını belirtin.”

### Başlangıçtan önce

Yazılı yetkiyi, takvimi, acil durum bağlantılarını ve kanıt yönetimini belirleyin. İlk talebe canlı erişim bilgileri, müşteri kayıtları veya olay ayrıntıları eklemeyin.

### ZERO KNOWLEDGE SECURITY

Zero Knowledge Teknoloji Anonim Şirketi / İstanbul, Türkiye. www.zeroknowledges.com/tr/araclar/ adresinden özet hazırlayın veya contact@zeroknowledges.com adresine yazın.

[PDF sayfasını aç 15 →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=15)

## İncelemenizin kapsamını belirleyin

Raporun kime sunulacağını ve hangi kararı destekleyeceğini belirlemek için [web ve API kapsam rehberini](https://www.zeroknowledges.com/tr/web-api-guvenlik-incelemesi/) kullanın.

[Teklif isteyin](https://www.zeroknowledges.com/tr/iletisim/?engagement=application-security-review)
