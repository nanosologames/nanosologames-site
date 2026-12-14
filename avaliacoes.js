// Página de avaliações: o português está no HTML; aqui ficam o inglês, o chinês e o mural.
const RV_EN = {
  "nav.home": "Home", "nav.play": "Play", "nav.guide": "Guide", "nav.patch": "Updates",
  "g.back": "← Back to home",
  "rv.title": "Reviews",
  "rv.lead": "What the survivors who already set foot on the island are saying, written at the end of a match by people who played.",
  "rv.all": "All",
  "rv.empty": "No reviews here yet. Play a match and be the first to tell how it went.",
  "rv.more": "See more",
  "rv.how": "Want to leave a review? Play a beta match with an account. At the end of it you tell us what you thought, and your review may show up here. That way only people who really played can review.",
  "rv.cta.p": "Played it? At the end of the match, tell us what you thought. Your review may show up here.",
  "rv.cta.btn": "Play the beta",
  "foot.made": "Made in Brazil.",
};
const RV_ZH = {
  "nav.home": "首页", "nav.play": "游玩", "nav.guide": "指南", "nav.patch": "更新",
  "g.back": "← 返回首页",
  "rv.title": "玩家评价",
  "rv.lead": "已经踏上小岛的幸存者们怎么说。评价由玩过的人在比赛结束时写下。",
  "rv.all": "全部",
  "rv.empty": "这里还没有评价。玩一局，成为第一个讲述体验的人吧。",
  "rv.more": "查看更多",
  "rv.how": "想写评价吗？用账号玩一局测试版。比赛结束时说说你的想法，你的评价可能会出现在这里。这样只有真正玩过的人才能评价。",
  "rv.cta.p": "玩过了吗？比赛结束时说说你的想法，你的评价可能会出现在这里。",
  "rv.cta.btn": "试玩测试版",
  "foot.made": "巴西制作。",
};
const RV_MSG = {
  pt: { allc: "Todos os países", count: n => (n === 1 ? "1 avaliação de quem jogou" : n + " avaliações de quem jogou"),
        need: "Escolha a nota e escreva a avaliação.", sending: "Enviando...", sent: "Recebido, obrigado! Sua avaliação aparece aqui depois que o estúdio der uma olhada.",
        fail: "Não deu para enviar agora. Tente de novo em alguns minutos.", pick: "Escolha o país" },
  en: { allc: "All countries", count: n => (n === 1 ? "1 review from players" : n + " reviews from players"),
        need: "Pick a rating and write your review.", sending: "Sending...", sent: "Got it, thank you! Your review shows up here once the studio has a look at it.",
        fail: "Could not send it right now. Try again in a few minutes.", pick: "Pick your country" },
  zh: { allc: "所有国家和地区", count: n => n + " 条玩家评价",
        need: "请选择评分并写下评价。", sending: "发送中...", sent: "已收到，谢谢！工作室看过之后，你的评价就会出现在这里。",
        fail: "暂时无法发送，请几分钟后再试。", pick: "选择国家或地区" },
};
// países da lista do formulário (o nome sai do próprio navegador, no idioma do site)
const RV_COUNTRIES = ["BR", "PT", "US", "CA", "MX", "AR", "CL", "CO", "PE", "UY", "PY", "BO", "VE", "EC", "ES", "FR", "DE", "IT", "GB", "IE", "NL", "BE", "CH", "AT", "PL", "SE", "NO", "DK", "FI", "RU", "UA", "TR", "JP", "KR", "CN", "TW", "HK", "PH", "ID", "MY", "TH", "VN", "SG", "IN", "AU", "NZ", "ZA", "AO", "MZ", "CV", "NG", "EG", "MA", "SA", "AE", "IL"];

(function () {
  const PT = {};
  document.querySelectorAll("[data-i18n]").forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
  const T = { pt: document.title, en: document.body.dataset.titleEn, zh: document.body.dataset.titleZh };
  const $ = id => document.getElementById(id);
  const msg = () => RV_MSG[RV.lang()] || RV_MSG.pt;

  let stats = null, rows = [], offset = 0, filterStars = "", filterCountry = "";
  const PAGE = 24;

  function paintStats() {
    if (!stats || !stats.count) { $("rv-sum").hidden = true; return; }
    $("rv-sum").hidden = false;
    $("rv-avg").textContent = RV.fmtNum(stats.avg);
    $("rv-avg-stars").innerHTML = RV.avgStars(stats.avg);
    $("rv-count").textContent = msg().count(stats.count);
    const bs = stats.by_star || {};
    let h = "";
    for (let s = 5; s >= 1; s--) {
      const n = bs[s] || 0;
      h += '<div class="rv-bar">' + s + ' <span class="t"><b style="width:' + Math.round(100 * n / stats.count) + '%"></b></span><span class="n">' + n + "</span></div>";
    }
    $("rv-bars").innerHTML = h;
  }
  function paintCountryFilter() {
    const sel = $("rv-country");
    const list = (stats && stats.countries) || [];
    sel.innerHTML = "";
    sel.add(new Option(msg().allc, ""));
    list.forEach(cc => sel.add(new Option(RV.countryName(cc), cc)));
    sel.value = filterCountry;
    $("rv-filters").hidden = !(stats && stats.count);
  }
  function paintGrid() {
    const g = $("rv-grid");
    g.innerHTML = "";
    rows.forEach(r => g.appendChild(RV.card(r)));
    $("rv-empty").hidden = rows.length > 0;
  }
  async function load(more) {
    if (!more) { offset = 0; rows = []; }
    try {
      const got = await RV.rpc("public_reviews", { p_limit: PAGE, p_offset: offset, p_stars: filterStars ? Number(filterStars) : null, p_country: filterCountry || null });
      rows = rows.concat(got || []);
      offset += (got || []).length;
      $("rv-more").hidden = (got || []).length < PAGE;
    } catch (e) { $("rv-more").hidden = true; }
    paintGrid();
  }

  // filtros
  document.querySelectorAll(".rv-chip").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".rv-chip").forEach(x => x.classList.toggle("on", x === b));
    filterStars = b.dataset.stars;
    load(false);
  }));
  $("rv-country").addEventListener("change", e => { filterCountry = e.target.value; load(false); });
  $("rv-more").addEventListener("click", () => load(true));

  const apply = lang => {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = T[lang] || T.pt;
    const d = lang === "en" ? RV_EN : lang === "zh" ? RV_ZH : PT;
    document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.dataset.i18n; el.innerHTML = d[k] ?? PT[k]; });
    const lg = $("bi-logo");
    if (lg) lg.src = lg.dataset[lang] || lg.dataset.en;
    paintStats(); paintCountryFilter(); paintGrid();
  };
  document.addEventListener("sitelang", e => apply(e.detail));
  $("year").textContent = new Date().getFullYear();
  apply(window.SITE_LANG || "pt");
  RV.rpc("review_stats").then(s => { stats = s; paintStats(); paintCountryFilter(); }).catch(() => {});
  load(false);
})();
