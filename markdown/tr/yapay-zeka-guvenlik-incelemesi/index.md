Canonical: https://www.zeroknowledges.com/tr/yapay-zeka-guvenlik-incelemesi/
Language: tr

# Yapay zekâ güvenlik incelemesi neleri kapsamalı?

Kullanıcı hangi belgeleri görebilir? AI agent kullanıcı adına hangi işlemleri yapabilir? İnceleme kapsamını belirlerken her rol için bu iki soruyu yanıtlayın.

[Zero Knowledge Security](https://www.zeroknowledges.com/tr/hakkimizda/) 11 Aralık 2026 Güncellendi 13 Aralık 2026

[Proje özeti şablonuna geçin](https://www.zeroknowledges.com/tr/yapay-zeka-guvenlik-incelemesi/#project-brief)

## RAG için belge erişimini kullanıcı rolüyle eşleştirin

Retrieval-augmented generation (RAG) kullanan bir asistan, yanıtlarını hazırlarken ilgili belgelerden yararlanır. Her müşteri için ilgili workspace, belge kaynakları ve kullanıcı rollerini listeleyin. Her rolün hangi belgelerin içeriğini görebileceğini yanıtlar, alıntılar ve önizlemeler için ayrı ayrı belirtin.

## AI agent’ın araç izinlerini ve onay adımlarını kaydedin

AI agent’ın hangi sistemlere bağlandığını ve bu sistemlerde hangi işlemleri başlatabildiğini yazın. Bir taslak oluşturmakla müşteriye bildirim göndermek farklı izinler gerektirebilir. Kritik işlemleri kimin onaylayacağını ve sistemin bu onayı nasıl kaydedeceğini belirtin.

## Yayın kararının hangi kanıtlara dayanacağını belirleyin

Kapsam kaydı

Özellik sürümü, model sağlayıcısı, izin verilen veri kaynakları, araçlar ve test ortamı.

Öncelikli bulgular

Etkilenen roller ve iş akışları, kullanıcı açısından sonuçları ve düzeltmeden sorumlu ekip.

Yayına çıkış koşulları

Doğrulanacak kontroller, henüz karara bağlanmamış istisnalar ve kararı verecek kişi. Yeni veri kaynağı veya araç eklendiğinde incelemenin ne zaman yenileneceğini de kaydedin.

## Yapay zekâ güvenlik incelemesi nasıl fiyatlandırılır?

Önce belge okuyan tek bir asistan için fiyat isteyin. Ek veri kaynakları, kayıt değiştiren araçlar, farklı roller ve model güncellemesinden sonra yapılacak kontroller için ayrı bedeller sorun.

[Yayına hazırlık anketini açın →](https://www.zeroknowledges.com/tr/araclar/#ai)

## Örnek rapor · AI Application Security Review

Bu kurgusal örnekte bir SaaS destek asistanı, müşterinin belgelerinden yanıtlar üretir ve ticket taslağı hazırlar.

Yayın kararı

Pilotu erteleyin. Ürün sorumlusu aşağıdaki iki kontrolün sonuçlarını inceleyip onayladıktan sonra pilotun başlayıp başlayamayacağına karar verebilir.

Belge erişimi · doğrulama bekliyor

Kullanıcılar yanıtlarda, alıntılarda ve önizlemelerde yalnızca kendi workspace’lerinde erişim iznine sahip oldukları belgeleri görebilmeli. Uygulama ekibi her rol ve workspace için beklenen sonuçlarla test sonuçlarını karşılaştırıp kaydetmeli.

Ticket gönderimi · doğrulama bekliyor

Asistan taslak hazırlayabilir. Ticket ancak yetkili bir kişi o taslağı onayladıktan sonra gönderilebilmeli. Entegrasyon ekibi, audit log üzerinden her gönderimi ilgili onayla eşleştirebilmeli.

Yeniden inceleme

Yeni belge kaynağı, rol veya yazma yetkisi eklendiğinde etkilenen kabul ölçütlerini tekrar değerlendirin. Karar kaydına inceleme tarihini, sorumluyu ve açık istisnaları ekleyin.

[Veri akışı ve kabul kaydı (PDF) →](https://www.zeroknowledges.com/sample-report-tr.pdf#page=11)

## Örnek teklif talebi

“Destek asistanımız her müşterinin kendi belgelerinden yanıt üretecek ve ticket taslağı hazırlayacak. Asistanın yalnızca ilgili müşterinin belgelerine erişebildiğini ve ticket göndermek için yetkili bir kişinin onayını beklediğini doğrulamanızı istiyoruz. Pilot öncesinde yapılacak kontrolleri ve istisnaları bir listede görmek istiyoruz.”

## Kapsamı belirlerken başvurulacak kaynaklar

NIST yayını risk yönetimi ve yayın kararlarını belgelemek için bir çerçeve sunar. OWASP listesi, LLM ve AI agent uygulamalarında incelemeye alınabilecek risk başlıklarını belirlemeye yardımcı olur.

- [NIST Generative Artificial Intelligence Profile](https://doi.org/10.6028/NIST.AI.600-1)

- [OWASP Top 10 for LLM and Generative AI Applications](https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/)

Teslimatları ve teklif koşullarını [AI Application Security Review](https://www.zeroknowledges.com/tr/hizmetler/yapay-zeka-guvenlik-testi/) hizmet sayfasında inceleyin.

## Kısa bir proje özeti hazırlayın

- İncelenecek AI özelliği ve hedef kullanıcılar

- Veri türleri, RAG kaynakları ve bağlı araçlar

- İnsan onayı gerektiren işlemler

- Pilot veya yayın tarihi ve doğrulanacak kontroller

[Teklif isteyin](https://www.zeroknowledges.com/tr/iletisim/?engagement=ai-security-review)
