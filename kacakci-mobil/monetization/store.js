// Satın alma: RevenueCat (App Store satın almalarını sizin yerinize yönetir).
// Eklenti: @revenuecat/purchases-capacitor  (sürüm farkı olursa küçük uyarlama gerekebilir)
(function () {
  const C = window.MONETIZATION_CONFIG, Cap = window.Capacitor;
  const RC = Cap && Cap.Plugins && Cap.Plugins.Purchases;
  const native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform() && RC);
  const Store = {
    native, ready: false, pkgs: {},
    async init() {
      if (!native) return;
      try {
        await RC.configure({ apiKey: C.revenuecat.iosApiKey });
        const o = await RC.getOfferings();
        const cur = o && (o.current || (o.offerings && o.offerings.current));
        ((cur && cur.availablePackages) || []).forEach(p => { Store.pkgs[p.product.identifier] = p; });
        const ci = await RC.getCustomerInfo();
        Store.applyInfo(ci.customerInfo || ci);
        Store.ready = true;
      } catch (e) { console.warn('Store init', e); }
    },
    applyInfo(info) {
      const act = (info && info.entitlements && info.entitlements.active) || {};
      if (act.reklamsiz && window.GameBridge) window.GameBridge.setNoAds(true);
      if (act.yoldas && window.GameBridge) window.GameBridge.setCompanionPack(true);
      if (act.donate && window.GameBridge) window.GameBridge.grantDonate();
    },
    price(id) { const p = Store.pkgs[id]; return p ? p.product.priceString : null; },
    // Başarılıysa ürünü oyuna verir
    async buy(id) {
      if (!native) return { ok: false, simulated: true };
      const pkg = Store.pkgs[id];
      if (!pkg) return { ok: false, error: 'Ürün bulunamadı' };
      try {
        const r = await RC.purchasePackage({ aPackage: pkg });
        Store.applyInfo(r.customerInfo);
        Store.grant(id);
        return { ok: true };
      } catch (e) { return { ok: false, cancelled: !!(e && e.userCancelled), error: String(e && e.message || e) }; }
    },
    grant(id) {
      const d = C.products[id]; if (!d || !window.GameBridge) return;
      if (d.cash) window.GameBridge.addCash(d.cash);
      if (d.policeDays) window.GameBridge.addPoliceDays(d.policeDays);
      if (d.entitlement === 'reklamsiz') window.GameBridge.setNoAds(true);
      if (d.entitlement === 'yoldas') window.GameBridge.setCompanionPack(true);
      if (d.entitlement === 'donate') window.GameBridge.grantDonate();
    },
    // Apple zorunlu tutar: "Satın alımları geri yükle" butonu bunu çağırır
    async restore() {
      if (!native) return { ok: false, simulated: true };
      try { const r = await RC.restorePurchases(); Store.applyInfo(r.customerInfo || r); return { ok: true }; }
      catch (e) { return { ok: false, error: String(e && e.message || e) }; }
    }
  };
  window.Store = Store;
})();
