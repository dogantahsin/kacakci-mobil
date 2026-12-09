# Kaçakçı (prototip)

Oyun tek dosya: `www/index.html` (HTML + CSS + JavaScript). Derleme gerekmez.

## 1) Kodlara bakmak (bilgisayarında)
1. Ücretsiz bir editör kur: **Visual Studio Code** (code.visualstudio.com). Notepad++ ya da Sublime da olur.
2. VS Code > File > Open Folder > bu klasörü (`kacakci-mobil`) seç.
3. Soldan `www/index.html` dosyasını aç. Kod bu dosyada.
4. Oyunu çalıştırmak için `www/index.html` dosyasına çift tıkla (tarayıcıda açılır).
   Hata ayıklamak için tarayıcıda F12 > Console.
5. İstersen yerel sunucu: Node.js kurulu ise `npx serve www`.

Dosya yapısı: `index.html` içinde 6 ayrı `<script>` bloğu var. Sonraki bloklar
önceki bloklardaki bazı fonksiyonları yeniden tanımlıyor (yama üstüne yama).
Çalışır ama dağınık. Sonraki aşamada temiz tek bir sürüme dönüştürmek iyi olur.
Oyun kaydı tarayıcının `localStorage` alanında tutulur (anahtar: `kacakci-v2`).

## 2) Telefona çevirmek (Capacitor ile)
Gerekenler: Node.js (LTS). Android için Android Studio, iOS için Mac + Xcode.

```
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap add android
npx cap add ios        # sadece Mac'te
npx cap sync
npx cap open android   # Android Studio açılır, telefona Run
npx cap open ios       # Xcode açılır (Mac)
```
- `www/index.html` her değiştiğinde `npx cap sync` çalıştır.
- Windows'ta iOS derlemesi yapılamaz. Mac yoksa bulut Mac (Codemagic, GitHub Actions macOS,
  MacinCloud) kullanılabilir.
- Mağaza hesapları: Apple Developer (yıllık ücretli), Google Play (tek seferlik ücret).
- `appId` değerini (`com.tahsindogan.kacakci`) kendi paket adınla değiştir.

## 3) Gerçek reklam ve satın alma
Oyundaki reklam ve mağaza şu an **simülasyon**. Yayın öncesi bağlanacaklar:
- Reklam: AdMob (ör. `@capacitor-community/admob` eklentisi).
- Satın alma: Apple StoreKit / Google Play Billing (ör. RevenueCat eklentisi).
  Kalıcı ürünlerde (Reklamsız oyun) "Satın alımları geri yükle" butonu gerekir.
Eklentilerin güncel kurulum adımları için kendi dokümanlarına bak.

## 4) Reklam, altın ve satın alma (henüz bağlı değil)
Plan ve hazır kodlar ayrı duruyor, oyun koduna dokunulmadı:
- `docs/REKLAM-VE-SATIN-ALMA-PLANI.md` : adım adım plan (kod bilgisi gerekmez)
- `monetization/` : `config.js`, `ads.js`, `store.js`, `gold.js`, `leaderboard.js`
Hesapları açıp planın sonundaki formu doldurunca oyuna bağlanır.

## Gizli developer sayfası
Sağ alttaki menü simgesini aç, Ana sayfa'ya art arda 8 kez, ardından Araçlar'a 3 kez dokun. Yayında kaldırılacak.

Adım adım anlatım için `NASIL-YAPILIR.md` dosyasına bak.
