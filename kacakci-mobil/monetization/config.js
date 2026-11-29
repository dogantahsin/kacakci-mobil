// Bu dosyayı sadece "Bana göndereceklerin" listesindeki bilgilerle dolduracağız.
window.MONETIZATION_CONFIG = {
  testMode: true, // Yayında false yapılacak
  admob: {
    iosAppId: 'ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX',        // Info.plist'e de yazılır
    rewardedAdUnitIdIOS: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    interstitialAdUnitIdIOS: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    bannerAdUnitIdIOS: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    // Google'ın herkese açık TEST kimlikleri (testMode true iken kullanılır)
    testRewardedIOS: 'ca-app-pub-3940256099942544/1712485313',
    testInterstitialIOS: 'ca-app-pub-3940256099942544/4411468910',
    testBannerIOS: 'ca-app-pub-3940256099942544/2934735716'
  },
  revenuecat: { iosApiKey: 'appl_XXXXXXXXXXXXXXXXXXXXXXXX' },
  products: {
    polis_20gun:   { type: 'consumable',     policeDays: 20 },
    yoldas_paketi: { type: 'non_consumable', entitlement: 'yoldas' },   // her 20 günde +3 yoldaş hakkı
    sermaye_25k:   { type: 'consumable',     cash: 25000 },
    sermaye_60k:   { type: 'consumable',     cash: 60000 },
    sermaye_100k:  { type: 'consumable',     cash: 100000 },
    reklamsiz:     { type: 'non_consumable', entitlement: 'reklamsiz' },
    donate_paketi: { type: 'non_consumable', entitlement: 'donate' }      // Phoenix Spor (satışta olmayan araba)
  },
  // Oyundaki mağaza kimliği -> App Store ürün kimliği (entegrasyonda kullanılır)
  gameIdMap: { pol: 'polis_20gun', cmp: 'yoldas_paketi', cash25: 'sermaye_25k', cash60: 'sermaye_60k', cash100: 'sermaye_100k', noads: 'reklamsiz', donate: 'donate_paketi' },
  leaderboard: { provider: 'mock', gameCenterId: 'kacakci.puan' } // mock | gamecenter | firebase
};
