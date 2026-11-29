// Altın (premium para birimi). Oyun durumu `S` içinde `S.gold` olarak saklanır.
// Altın sadece gerçek parayla (ve küçük ödüllü reklam bonusuyla) kazanılır.
(function () {
  const PRICES = { jailRelease: 20, noPolice1Day: 5, skipTrip: 3, hangarUpgrade: 150, interrogationEscape: 25 };
  const Gold = {
    PRICES,
    balance() { return (window.S && window.S.gold) || 0; },
    add(n) { window.S.gold = Gold.balance() + n; if (window.save) window.save(); },
    spend(n) { if (Gold.balance() < n) return false; window.S.gold -= n; if (window.save) window.save(); return true; }
  };
  window.Gold = Gold;
  // Oyunun satın alma kodunun çağıracağı köprü (entegrasyonda oyuna bağlanır)
  window.GameBridge = {
    addGold(n) { Gold.add(n); },
    grantDonate() { if (window.SPOR !== undefined && !window.S.cars.includes(window.SPOR)) window.S.cars.push(window.SPOR); if (window.save) window.save(); },
    addCash(n) { window.S.cash += n; if (window.save) window.save(); },
    setCompanionPack(v) { window.S.cmpPack = v ? 1 : 0; if (v && !window.S.cmpDay) window.S.cmpDay = window.S.day; if (window.save) window.save(); },
    addPoliceDays(n) { window.S.nop = Math.max(window.S.nop || 0, window.S.day + 1) + n; if (window.save) window.save(); },
    setNoAds(v) { window.S.noads = v ? 1 : 0; if (window.save) window.save(); }
  };
})();
