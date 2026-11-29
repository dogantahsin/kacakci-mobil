# Kaçakçı: Reklam, Altın ve Satın Alma Planı (kod bilgisi gerektirmez)

Bu belge, oyuna Google AdMob ödüllü reklam, altın satın alma, reklamları kaldırma ve App Store
satın almalarını eklemek için ne yapacağını adım adım anlatır. **Mevcut oyun koduna dokunulmadı.**
Hazır kodlar `monetization/` klasöründe bekliyor; hesapları açıp bilgileri bana gönderdiğinde ben bağlarım.

## 0) Sen ne yapıyorsun, ben ne yapıyorum?
| Sen | Ben |
|---|---|
| Hesapları açarsın, formları doldurursun | Hazır kodu oyuna güvenli şekilde bağlarım |
| Aşağıdaki "Bana göndereceklerin" listesini doldurursun | Bilgileri kod dosyasına yerleştirir, test planını çıkarırım |
| Telefonda test edersin (TestFlight) | Hata çıkarsa düzeltirim |

## 1) Projenin incelemesi (özet)
- Oyun tek dosya: `www/index.html`. Kayıt tarayıcı hafızasında (`kacakci-v2`).
- **Reklam bugün simülasyon.** Tüm reklam istekleri tek bir yerden geçiyor (`adThen`). Kullanıldığı yerler:
  1. Yolculuğu hemen bitir
  2. "2 gün polis çevirmesin"
  3. Polis çevirmesini geç
  4. Hapisten çık
  5. İfadede yakalanınca serbest kal
  6. Ana sayfadaki "Reklam izle, X TL kazan" bonusu
  7. 10 dakikada bir çıkan geçiş reklamı (şu an da simülasyon)
- **Mağaza bugün simülasyon.** Oyunda ayrı bir "Mağaza" sekmesi var, 6 ürün (`IAP` listesi, `showIap`, `grant`). Reklamsız oyun kaydı `S.noads`, yoldaş paketi `S.cmpPack`.
- **Banner reklam alanı** ekranın altında simülasyon olarak duruyor (`#adbar`).
- **Güvenli yöntem:** Yeni dosyalar sadece telefonda çalışır. Tarayıcıda (web) simülasyon aynen kalır,
  yani mevcut oyun bozulmaz.

## 2) Gerekenler (kontrol listesi)
- [ ] Apple Developer Program üyeliği (yıllık ücretli; güncel fiyat developer.apple.com'da)
- [ ] Bir Mac (yoksa bulut Mac kiralanır: Codemagic, MacinCloud gibi)
- [ ] Google AdMob hesabı (ücretsiz): admob.google.com
- [ ] RevenueCat hesabı (satın almaları yönetir, başlangıç katmanı var; güncel koşulları sitesinden kontrol et)
- [ ] Gizlilik politikası sayfası (internette bir adres). Bedava sayfa servisiyle yapabilirsin.
- [ ] Destek e-postası
- [ ] (İstersen) Android için Google Play Console hesabı

## 3) Adım adım

### A) Uygulama kimliği
Benzersiz bir kimlik seç, örn. `com.seninadin.kacakci`. Bunu her yerde aynen kullanacaksın.

### B) App Store Connect'te uygulama oluştur
1. appstoreconnect.apple.com > Uygulamalarım > "+" > Yeni Uygulama.
2. Ad: Kaçakçı (alınmışsa değiştir), dil: Türkçe, Bundle ID: A'daki kimlik.
3. Yaş sınırı anketinde suç temasını dürüst işaretle (oyun kurgusal mal ve suç teması içeriyor; Apple 17+ isteyebilir).

### C) Satın alma ürünleri (App Store Connect > Uygulamam > Satın Almalar)
Aşağıdaki kimlikleri **birebir** gir:
| Ürün kimliği | Tür | Ne verir | Fiyat (₺) |
|---|---|---|---|
| `polis_20gun` | Tüketilebilir | 20 gün polis rahat bıraksın (kontrol noktası ve ifade çağrısı çıkmaz) | 5 |
| `yoldas_paketi` | Tüketilemez (kalıcı) | Her 20 günde bir tüm can yoldaşlara +3 yardım hakkı | 20 |
| `sermaye_25k` | Tüketilebilir | 25.000 TL oyun parası (oyun başlangıcı için) | 10 |
| `sermaye_60k` | Tüketilebilir | 60.000 TL oyun parası | 20 |
| `sermaye_100k` | Tüketilebilir | 100.000 TL oyun parası | 31 |
| `reklamsiz` | Tüketilemez (kalıcı) | Banner ve geçiş reklamlarını kaldırır, ödüllü reklamlar beklemeden ödül verir | 40 |
| `donate_paketi` | Tüketilemez (kalıcı) | Satışta olmayan özel spor araba: Phoenix Spor | 100 |
Her ürüne Türkçe ad, açıklama ve (istenirse) bir ekran görüntüsü ekle. Fiyatı Apple'ın fiyat listesinden seçersin;
tam ₺31 gibi bir değer listede yoksa en yakın değer çıkar (örn. 30,99 ya da 34,99).

### D) RevenueCat
1. revenuecat.com > hesap aç > yeni proje.
2. iOS uygulaması ekle (Bundle ID aynı). App Store Connect ile bağlama adımlarını ekran yönlendirir.
3. Products bölümüne C'deki 6 ürünü ekle.
4. Entitlements > yeni: `reklamsiz` (ürün: reklamsiz).
5. Offerings > `default` > 6 ürünü paket olarak ekle.
6. API Keys > iOS **public** anahtarı kopyala (`appl_...` ile başlar).

### E) AdMob
1. AdMob'da "Uygulama ekle" > iOS > App Store'a henüz çıkmadıysa "hayır" seç.
2. **Uygulama Kimliği**'ni kopyala (`ca-app-pub-...~...`).
3. Üç reklam birimi oluştur: **Ödüllü** (`odullu`), **Geçiş** (`gecis`) ve **Banner** (`banner`, ekranın en altındaki küçük reklam).
   Üçünün **Reklam Birimi Kimliği**ni kopyala (`ca-app-pub-.../...`).
4. Gizlilik ve mesajlar bölümünde AB/İngiltere için izin (onay) mesajı oluştur (zorunluluk için).
5. Test cihazını (kendi iPhone'unu) AdMob'a ekle. Testte **test kimlikleri** kullanılır, kendi reklamlarına
   tıklama; hesabın kapanabilir.

### F) Reklam alanları (oyunda şu an simülasyon)
**Ödüllü reklam** (oyuncu isteyerek izler, bitince ödül verilir):
1. Ana sayfa: "Reklam izle, X TL kazan" (arada bir çıkar; X aracının kapasitesine göre 1.000 TL'den 25.000 TL ve üzerine)
2. "2 gün polis çevirmesin"
3. Polis kontrol noktasında "Reklam izle, çevirmeyi geç"
4. Hapisten çık
5. İfadede yakalanınca serbest kal
6. Kumarhane: pul bitince "reklam izle, 2 pul kazan"
7. "Reklam izle, hemen var" (Aşama 2'den itibaren, Aşama 1'de yok)

**Geçiş reklamı:** 10 dakikalık aktif oyunda bir.
**Banner:** Ekranın en altında küçük reklam; görününce alt panel yukarı kayar. Reklamsız oyunla kalkar.

AdMob'da 3 reklam birimi yeterli: `odullu`, `gecis`, `banner`.

### G) Sıralama (liderlik tablosu)
- **Kolay yol:** Game Center. App Store Connect > Game Center > Liderlik Tabloları > yeni tablo (kimlik `kacakci.puan`,
  skor biçimi: tam sayı, yüksekten düşüğe). Apple'ın hazır sıralama ekranı gelir.
- **Oyun içinde tam sıranı göstermek için:** Firebase (ücretsiz başlangıç). `monetization/leaderboard.js` içinde hazır kod var.
- Önemli: Sunucu doğrulaması yoksa puanlar hile ile gönderilebilir. Ciddi bir yarışma için sonraki aşamada sunucu kontrolü eklemeliyiz.

### H) Bana göndereceklerin (kopyala-yapıştır formu)
```
Bundle ID:
RevenueCat iOS public API key (appl_...):
AdMob iOS Uygulama Kimliği (ca-app-pub-...~...):
AdMob iOS Ödüllü Reklam Birimi Kimliği:
AdMob iOS Geçiş Reklam Birimi Kimliği:
AdMob iOS Banner Reklam Birimi Kimliği:
Game Center liderlik tablosu kimliği:
Gizlilik politikası adresi:
```
Bunları gönderince ben `monetization/config.js` dosyasını doldurur, oyuna bağlarım (aşağıdaki "Entegrasyon").

## 4) Entegrasyon (ben yapacağım, mevcut oyun bozulmaz)
1. `index.html` içine 5 küçük script ekleme (`config.js`, `ads.js`, `store.js`, `gold.js`, `leaderboard.js`).
2. `adThen` fonksiyonunu telefonda gerçek ödüllü reklama yönlendirme (web'de simülasyon kalır).
3. 10 dakikalık reklamı geçiş reklamına çevirme (reklamsız satın alınmışsa çıkmaz).
4. Mağazayı gerçek satın almaya bağlama + "Satın alımları geri yükle" butonu (Apple zorunlu tutar).
5. Oyun parası paketleri ve yoldaş paketini gerçek satın almaya bağlama (zaten oyunda mağaza sayfası var).
6. Sıralama kartını Game Center/Firebase'e bağlama.
7. Developer sayfası ve test butonlarını yayın sürümünden kaldırma.

## 5) Test planı
1. Önce test kimlikleriyle (`testMode: true`) iPhone'da TestFlight ile dene.
2. Ödüllü reklam bitince ödül veriyor mu? Reklamı kapatınca ödül **vermiyor** mu?
3. Satın alma "sandbox" test hesabıyla yap (App Store Connect > Kullanıcılar ve Erişim > Sandbox).
4. Reklamsız al > uygulamayı sil/yükle > "Geri yükle" ile geri geliyor mu?
5. Uçak modunda oyun çökmüyor mu? Sıralama "çevrimdışı" diyor mu?
6. Her şey tamamsa `testMode: false` yapıp son sürümü gönder.

## 6) Yayın öncesi Apple kontrol listesi
- [ ] "Satın alımları geri yükle" butonu var
- [ ] Reklam takibi izni (ATT) penceresi metni var
- [ ] Gizlilik etiketleri (App Privacy) dolduruldu: reklam kimliği, satın alma, oyun içeriği
- [ ] Yaş derecelendirmesi doğru
- [ ] Developer sayfası ve test butonları kaldırıldı
- [ ] "Test verisi" / "simülasyon" yazıları kaldırıldı
- [ ] Uygulama simgesi ve ekran görüntüleri hazır

## 7) Dürüst notlar
- **Kumarhane riski:** Oyundaki kumarhane gerçek para değil, oyun parasıyla çalışıyor. Yine de Apple ve Google "simüle edilmiş kumar"
  içeriğini yaş derecelendirmesinde işaretlemeni ister (genelde 17+). Oyun parasının gerçek parayla satılması ve pulun reklamla
  kazanılması kural kontrolüne takılabilir. Yayın öncesi Apple App Review Kuralları ve AdMob politikalarının güncel metnini kontrol et.
- Eklenti sürümleri zamanla değişir; bağlarken küçük uyarlama gerekebilir. Hazır kodlar bu sandbox'ta
  telefon eklentileriyle denenemedi, ilk gerçek test TestFlight'ta olacak.
- Çocuklara yönelik değil. Reklam sıklığı (10 dk) ve ödüllü reklam sayısı oyuncu memnuniyetini etkiler, sonradan ayarlanır.
- iOS derlemesi için Mac gerekir; Windows kullanıcısı için `codemagic.yaml` hazır (NASIL-YAPILIR.md bölüm 11).
