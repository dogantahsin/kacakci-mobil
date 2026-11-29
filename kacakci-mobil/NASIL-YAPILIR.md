# Kaçakçı: Nasıl Yapılır? (adım adım, kod bilgisi gerekmez)

## 1) Zip içindeki dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `www/index.html` | Oyunun kendisi (tüm kod burada) |
| `docs/REKLAM-VE-SATIN-ALMA-PLANI.md` | AdMob + App Store satın alma planı, hesap açma adımları |
| `monetization/` | Reklam, satın alma, sıralama için hazır kodlar (henüz oyuna bağlı değil) |
| `capacitor.config.json`, `package.json` | Telefona çevirmek için ayarlar |
| `codemagic.yaml` | Windows'tan iOS derlemesi için bulut Mac ayarı (bölüm 11) |

## 2) Kodlara bilgisayarında bakmak
1. Ücretsiz **Visual Studio Code** kur (code.visualstudio.com). Mor ikonlu "Visual Studio" değil, mavi ikonlu olan.
2. Zip'i sağ tık > "Tümünü ayıkla" ile aç.
3. VS Code > File > Open Folder > ayıkladığın `kacakci-mobil` klasörü.
4. Soldan `www` > `index.html`.

## 3) Oyunu bilgisayarında çalıştırmak
- `www\index.html` dosyasına çift tıkla, tarayıcıda açılır. Güncelledikten sonra **Ctrl+F5** ile yenile.
- Hata olursa tarayıcıda F12 > Console sekmesindeki kırmızı satırı bana gönder.
- Oyunun üstünde kırmızı bir hata şeridi çıkarsa yazısını bana gönder (dokununca kapanır).
- Kaydı sıfırlamak için: oyunun altındaki "Yeniden başla" butonu.

## 4) Gizli developer sayfası (test için)
1. Sağ alttaki **menü simgesine** dokun (menü açılır).
2. **Ana sayfa**'ya art arda **8 kez**, hemen ardından **Araçlar**'a art arda **3 kez** dokun.
3. Developer sayfası açılır: para, yıl, aşama, polis, ifade, bulmaca, hapis, tefeci, hangar, karaborsa, kumarhane pulu, görev tamamlama ve diyalog düğmeleri vardır.
4. Yayından önce bu sayfa kaldırılacak.

## 5) Oyun içi sistemlerin kısa özeti (test ederken bak)
- **Para akışı:** Her işlemde ekranda +3.000 (yeşil) / -2.000 (kırmızı) çıkar; Ana sayfada "Bugün" kartı net kâr/zararı gösterir.
- **Menü:** Sağ alttaki simge. Sayfaların kendi renkleri vardır; Ana sayfa oyun saatine göre sabah turuncu, gece mavi olur.
- **Aşama 1:** Satışlarda +%20 kâr desteği, yolculuk en fazla 45 sn, "hemen var" reklamı yok.
- **Aşama 3:** Kumarhane (pul 1.000 TL alış, 900 TL satış, zar %50-%50, kazı kazan) ve Görevler açılır.
- **Görevler:** Günlük 3 görev + sürpriz kutu, haftalık 3 görev + kumarhane bileti, 7 günlük giriş ödülü (5. gün Altın Jeep).
- **Polis:** Kontrol noktasında polis konuşur; ekran kararır, siren çalar. Seçenekler renkli: kırmızı kaç, sarı rüşvet ve malın yarısı, yeşil yoldaşla kaç, mavi reklam.
- **Yardımcılar (Karakter sayfası):** Muhasebeci Leyla, GARA Gökalp, Bugy. Her biri 50.000 TL, 20 günde bir 20.000 TL maaş alırlar.
- **Zaman:** 1 gün = 1 dakika, 1 yıl = 40 gün. Oyunu kapatınca en fazla 20 gün geçer.
- **Araçlar:** 8 yük aracı (Tır 1000 yük, Kargo Helikopteri 500.000 TL, Kargo Uçağı 1.000.000 TL) ve 8 + 2 özel araba (Altın Jeep, Phoenix Spor).
- **Mağaza:** 7 ürün (polis ₺5, yoldaş ₺20, sermaye ₺10/₺20/₺31, reklamsız ₺40, donate ₺100). Şimdilik test modunda, gerçek ödeme yok.

## 6) Telefona çevirmek
1. **Android (Windows'ta yapılabilir):** Node.js (LTS) ve Android Studio kur.
2. Klasörde Komut İstemi (Command Prompt, PowerShell değil) aç:
   ```
   npm install
   npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/haptics
   npx cap add android
   npx cap sync
   npx cap open android
   ```
3. Android Studio açılınca telefonu USB ile bağla (geliştirici modu açık), "Run" düğmesine bas.
4. **iPhone/iPad için** Mac gerekir; Windows'ta en hızlı yol aşağıdaki **bölüm 11** (Codemagic bulut Mac).
5. `www/index.html` her değiştiğinde `npx cap sync` çalıştır.

## 7) Reklam ve satın almayı gerçeğe bağlamak
1. `docs/REKLAM-VE-SATIN-ALMA-PLANI.md` dosyasını sırayla uygula: hesapları aç, ürünleri gir.
2. Planın sonundaki formu doldurup bana gönder. Ben `monetization/config.js` dosyasını doldurup oyuna bağlarım.
3. Önce test kimlikleriyle TestFlight'ta dene, sonra `testMode: false` yap.

**Oyundaki mağaza kimliği -> App Store ürün kimliği:**
| Oyunda | App Store |
|---|---|
| 20 gün polis | `polis_20gun` (₺5) |
| Yoldaş paketi | `yoldas_paketi` (₺20, kalıcı) |
| Başlangıç sermayesi 25.000 TL | `sermaye_25k` (₺10) |
| Orta sermaye 60.000 TL | `sermaye_60k` (₺20) |
| Büyük sermaye 100.000 TL | `sermaye_100k` (₺31) |
| Reklamsız oyun | `reklamsiz` (₺40, kalıcı) |
| Donate paketi (Phoenix Spor) | `donate_paketi` (₺100, kalıcı) |

## 8) Yayından önce kaldırılacaklar / kontrol edilecekler
- [ ] Developer sayfası ve gizli kod
- [ ] "Test modu", "simülasyon", "örnek reklam" yazıları
- [ ] Sıralama örnek verisi (gerçek sıralama için Game Center ya da Firebase bağlanacak)
- [ ] Apple fiyat basamağı (₺31 gibi değerler listede olmayabilir)
- [ ] Yaş derecelendirmesi: suç teması ve simüle edilmiş kumar nedeniyle yüksek yaş sınırı gerekebilir
- [ ] "Satın alımları geri yükle" butonu, reklam takibi izni (ATT) metni, gizlilik etiketleri

## 9) Yapılan kontroller (bu sürüm)
Gerçek tarayıcıda (telefon ekran boyutunda) otomatik test edildi, hatasız geçti: oyun açılışı, kayıttan devam, eğitim, sağ menü, gizli sayfa, sayfa renkleri ve oyun saati, para akışı göstergesi, polis diyaloğu ve siren, ifade bulmacaları, hapis, karaborsa, olay sıklığı (3-4 yolda bir), yardımcılar (indirim, süre, maaş ve çevrimdışı kâr), kumarhane (zar oranı, kazı kazan beklenen değeri), görevler, giriş ödülü serisi, altın jeep, helikopter ve uçak, mağaza fiyatları ve rastgele tıklama testleri.
**Henüz test edilemeyenler:** gerçek telefon eklentileri (AdMob, satın alma, Game Center), ses efektleri (tarayıcıda çalışır, telefonda TestFlight'ta doğrulanacak).

## 10) Bu sürümde yeni olanlar (v11)
- Kiralama: sadece **10 dakika** (kira = dakikalık kazancın 8 katı). Satın alma = karakterin dakikalık kazancı x 105.
- Helikopter ve kargo uçağı yol animasyonunda **havada** süzülür, altında gölge görünür.
- Diyaloga dokununca yazı hızlı yazılır (polis, tefeci, hikâye diyalogları hariç).
- Kumarhane: pixel-art masada **Blackjack** (3:2, kasa 17'de durur, ikile) ve **Aralık zarı** (0-100 arası alt/üst sınırı sen seç; şans daraldıkça çarpan artar, geri ödeme %96) + kazı kazan.

- Görseller (v12): tüm araçlar, helikopter, uçak, yüzler ve yürüyen karakterler 2 kat çözünürlükte yeniden çizildi; tekerlek, far ışığı, egzoz dumanı, kuşlar, direkler eklendi.

## 11) Windows'tan App Store'a: en hızlı yol (Mac almadan)
Xcode yalnızca macOS'ta çalışır; bu yüzden derlemeyi **bulut Mac** yapar. En kolayı Codemagic:
1. **Apple Developer Program** üyeliği aç (developer.apple.com, yıllık ücretli). Onay 1-2 gün sürebilir; ilk iş bu.
2. App Store Connect'te uygulamayı oluştur (Bundle ID örn. `com.seninadin.kacakci`). `capacitor.config.json` içindeki `appId` ve `codemagic.yaml` içindeki `bundle_identifier` aynı olsun.
3. App Store Connect > Kullanıcılar ve Erişim > Entegrasyonlar > **App Store Connect API anahtarı** oluştur (.p8 dosyasını indir, Issuer ID ve Key ID'yi not al).
4. Projeyi **GitHub**'a yükle (github.com'da boş depo aç, "uploading an existing file" ile klasörü sürükle).
5. codemagic.io'ya GitHub ile gir > Add application > bu depoyu seç > `codemagic.yaml` otomatik bulunur.
6. Codemagic > Teams > Integrations > App Store Connect: API anahtarını `Kacakci-API-Key` adıyla ekle. Code signing kimliklerini Codemagic otomatik oluşturur.
7. **Start new build** de. ~10-15 dk sonra uygulama **TestFlight**'a düşer; iPhone'una TestFlight uygulamasıyla kurup dene.
8. Sorun yoksa App Store Connect'ten sürümü seç, ekran görüntüleri + gizlilik politikası + yaş derecelendirmesi gir, "İncelemeye gönder".
Notlar: Codemagic'in ücretsiz aylık dakika hakkı vardır (güncel limit sitesinde); ekran görüntüleri için iPhone simülatörü yerine telefondan alabilirsin. Ben bu sandbox'ta iOS derleyemem (macOS gerekir); yapılandırma dosyasını hazırladım, adımlarda takılırsan ekran görüntüsünü gönder.
Alternatif: MacinCloud gibi saatlik bulut Mac kiralayıp Xcode'u uzaktan kullanmak (daha manuel, yeni başlayan için zor).

## 12) Sorun çıkarsa
- Opera'da reklam engelleyici bazı öğeleri gizleyebilir; kalkan simgesinden kapat.
- Kayıt bozulduysa: tarayıcı ayarlarından bu sayfanın site verisini sil.
- Her hatada ekran görüntüsü + varsa kırmızı hata şeridi yazısı yeterli.
