// Google AdMob: ödüllü ve geçiş reklamı. Telefonda gerçek reklam, tarayıcıda null (oyun simülasyonu kullanır).
// Eklenti: @capacitor-community/admob  (sürüm farkı olursa küçük uyarlama gerekebilir)
(function () {
  const C = window.MONETIZATION_CONFIG, Cap = window.Capacitor;
  const AdMob = Cap && Cap.Plugins && Cap.Plugins.AdMob;
  const native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform() && AdMob);
  const rid = () => (C.testMode ? C.admob.testRewardedIOS : C.admob.rewardedAdUnitIdIOS);
  const iid = () => (C.testMode ? C.admob.testInterstitialIOS : C.admob.interstitialAdUnitIdIOS);
  const Ads = {
    native, ready: false, _reward: null, _fail: null,
    async init() {
      if (!native) return;
      try {
        await AdMob.initialize({ initializeForTesting: !!C.testMode });
        try { const t = await AdMob.trackingAuthorizationStatus(); if (t.status === 'notDetermined') await AdMob.requestTrackingAuthorization(); } catch (e) {}
        try { const c = await AdMob.requestConsentInfo(); if (c.isConsentFormAvailable && c.status === 'REQUIRED') await AdMob.showConsentForm(); } catch (e) {}
        AdMob.addListener('onRewardedVideoAdReward', () => { const f = Ads._reward; Ads._reward = null; if (f) f(); });
        AdMob.addListener('onRewardedVideoAdDismissed', () => { Ads._reward = null; Ads.preload(); });
        AdMob.addListener('onRewardedVideoAdFailedToLoad', () => { Ads.loaded = false; });
        AdMob.addListener('onRewardedVideoAdLoaded', () => { Ads.loaded = true; });
        Ads.ready = true; Ads.preload();
      } catch (e) { console.warn('AdMob init', e); }
    },
    async preload() { if (!native) return; try { await AdMob.prepareRewardVideoAd({ adId: rid(), isTesting: !!C.testMode }); } catch (e) { Ads.loaded = false; } },
    // Ödül ancak reklam sonuna kadar izlenirse verilir
    async showRewarded(onReward, onFail) {
      if (!native) { return false; }
      try { Ads._reward = onReward; if (!Ads.loaded) await Ads.preload(); await AdMob.showRewardVideoAd(); return true; }
      catch (e) { Ads._reward = null; if (onFail) onFail(e); return true; }
    },
    // Alt banner: yükseklik değişince oyunun alt paneli (CSS --adh) yukarı kayar
    async showBanner() {
      if (!native) return false;
      try {
        AdMob.addListener('bannerAdSizeChanged', s => document.documentElement.style.setProperty('--adh', (s.height || 0) + 'px'));
        await AdMob.showBanner({ adId: C.testMode ? C.admob.testBannerIOS : C.admob.bannerAdUnitIdIOS, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: 0, isTesting: !!C.testMode });
      } catch (e) {}
      return true;
    },
    async hideBanner() { if (native) { try { await AdMob.removeBanner(); document.documentElement.style.setProperty('--adh', '0px'); } catch (e) {} } },
    async showInterstitial() {
      if (!native) return false;
      try { await AdMob.prepareInterstitial({ adId: iid(), isTesting: !!C.testMode }); await AdMob.showInterstitial(); } catch (e) {}
      return true;
    }
  };
  window.Ads = Ads;
})();
