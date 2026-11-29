// Sıralama: mock (şimdiki test verisi), Game Center veya Firebase.
// Hile uyarısı: sunucu doğrulaması yoksa puanlar sahte gönderilebilir.
(function () {
  const C = window.MONETIZATION_CONFIG, Cap = window.Capacitor;
  const FB = { apiKey: 'FIREBASE_API_KEY', projectId: 'FIREBASE_PROJECT_ID' }; // sadece firebase seçilirse
  let tok = null, uid = null;
  const base = () => 'https://firestore.googleapis.com/v1/projects/' + FB.projectId + '/databases/(default)/documents';
  async function auth() {
    if (tok) return;
    const saved = localStorage.getItem('kc-fb'); if (saved) { const s = JSON.parse(saved); tok = s.t; uid = s.u; }
    const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FB.apiKey, { method: 'POST', body: JSON.stringify({ returnSecureToken: true }) });
    const j = await r.json(); tok = j.idToken; uid = j.localId; localStorage.setItem('kc-fb', JSON.stringify({ t: tok, u: uid }));
  }
  const LB = {
    async submit(score, name) {
      if (navigator.onLine === false) return false;
      if (C.leaderboard.provider === 'firebase') {
        await auth();
        await fetch(base() + '/scores/' + uid + '?updateMask.fieldPaths=score&updateMask.fieldPaths=name', {
          method: 'PATCH', headers: { Authorization: 'Bearer ' + tok },
          body: JSON.stringify({ fields: { score: { integerValue: String(score) }, name: { stringValue: String(name || '') } } }) });
        return true;
      }
      if (C.leaderboard.provider === 'gamecenter' && Cap && Cap.Plugins && Cap.Plugins.GameConnect) {
        await Cap.Plugins.GameConnect.submitScore({ leaderboardID: C.leaderboard.gameCenterId, totalScoreAmount: score });
        return true;
      }
      return false;
    },
    // Oyuncunun sırası (1 = en iyi). Firebase seçilirse gerçek sayım yapar.
    async rank(score) {
      if (C.leaderboard.provider !== 'firebase' || navigator.onLine === false) return null;
      await auth();
      const q = { structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'scores' }],
        where: { fieldFilter: { field: { fieldPath: 'score' }, op: 'GREATER_THAN', value: { integerValue: String(score) } } } },
        aggregations: [{ count: {}, alias: 'c' }] } };
      const r = await fetch(base() + ':runAggregationQuery', { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: JSON.stringify(q) });
      const j = await r.json();
      return 1 + Number(j[0].result.aggregateFields.c.integerValue);
    },
    async showNative() {
      if (C.leaderboard.provider === 'gamecenter' && Cap && Cap.Plugins && Cap.Plugins.GameConnect)
        await Cap.Plugins.GameConnect.showLeaderboard({ leaderboardID: C.leaderboard.gameCenterId });
    }
  };
  window.Leaderboard = LB;
})();
