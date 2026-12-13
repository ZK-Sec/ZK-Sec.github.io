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
