// Página de avaliações: o português está no HTML; aqui ficam o inglês, o chinês e o mural.
const RV_EN = {
  "nav.home": "Home", "nav.play": "Play", "nav.guide": "Guide", "nav.patch": "Updates",
  "g.back": "← Back to home",
  "rv.title": "Reviews",
  "rv.lead": "What the survivors who already set foot on the island are saying, written at the end of a match or right here, by people who played.",
  "rv.all": "All",
  "rv.empty": "No reviews here yet. Play a match and be the first to tell how it went.",
  "rv.more": "See more",
  "rv.write": "Write a review",
  "rv.f.title": "Tell us how it went",
  "rv.f.note": "Played Burnt Island? Leave your review. It shows up here once the studio has a look at it.",
  "rv.f.stars": "Your rating",
  "rv.f.cls": "Who you played as",
  "rv.f.text": "Your review",
  "rv.f.name": "Your name or nickname (optional)",
  "rv.f.country": "Your country",
  "rv.f.send": "Send review",
  "rv.cta.p": "Played it? At the end of the match, tell us what you thought. Your review may show up here.",
  "rv.cta.btn": "Play the beta",
  "foot.made": "Made in Brazil.",
};
const RV_ZH = {
  "nav.home": "首页", "nav.play": "游玩", "nav.guide": "指南", "nav.patch": "更新",
  "g.back": "← 返回首页",
  "rv.title": "玩家评价",
  "rv.lead": "已经踏上小岛的幸存者们怎么说。评价由玩过的人在比赛结束时或直接在这里写下。",
  "rv.all": "全部",
  "rv.empty": "这里还没有评价。玩一局，成为第一个讲述体验的人吧。",
  "rv.more": "查看更多",
  "rv.write": "写评价",
  "rv.f.title": "说说你的体验",
  "rv.f.note": "玩过 Burnt Island 吗？留下你的评价。工作室看过之后，它就会出现在这里。",
  "rv.f.stars": "你的评分",
  "rv.f.cls": "你使用的角色",
  "rv.f.text": "你的评价",
  "rv.f.name": "你的名字或昵称（可选）",
  "rv.f.country": "你的国家或地区",
  "rv.f.send": "发送评价",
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

  // formulário
  let fStars = 0, fCls = "";
  function paintForm() {
    $("rv-f-stars").querySelectorAll("button").forEach(b => b.classList.toggle("on", Number(b.dataset.v) <= fStars));
    const box = $("rv-f-cls");
    box.innerHTML = "";
    const names = RV.CLS[RV.lang()];
    ["soldado", "medico", "atleta", "batedor", "mateiro"].forEach(c => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = c === fCls ? "on" : "";
      b.innerHTML = '<img src="img/' + c + '.jpg" alt="">' + RV.esc(names[c]);
      b.addEventListener("click", () => { fCls = fCls === c ? "" : c; paintForm(); });
      box.appendChild(b);
    });
    // país: digita e aparecem as sugestões com a bandeira
    if (fCountry === null) {
      const g = (navigator.language.split("-")[1] || "").toUpperCase();
      fCountry = allCountries().some(c => c[0] === g) ? g : "";
    }
    $("rv-f-country").placeholder = msg().pick;
    $("rv-f-country").value = fCountry ? RV.countryName(fCountry) : "";
    $("rv-f-flag").innerHTML = RV.flag(fCountry);
  }

  // todos os países que o navegador conhece, no idioma do site (e em inglês, para achar digitando)
  let ccCache = {};
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function allCountries() {
    const lg = RV.lang();
    if (ccCache[lg]) return ccCache[lg];
    // fora: grupos, códigos especiais e países que não existem mais (Alemanha Oriental, URSS...)
    const skip = ["EU", "EZ", "UN", "QO", "XA", "XB", "ZZ", "AC", "CP", "DG", "EA", "IC", "TA", "XK",
      "AN", "BU", "CS", "DD", "DY", "FX", "HV", "NH", "NT", "RH", "SU", "TP", "VD", "YD", "YU", "ZR", "UK", "QU"];
    let dn, en;
    try { dn = new Intl.DisplayNames([window.HTML_LANG[lg]], { type: "region", fallback: "none" }); en = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" }); }
    catch (e) { return (ccCache[lg] = RV_COUNTRIES.map(c => [c, c, c])); }
    const out = [];
    for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
      const c = String.fromCharCode(a, b);
      if (skip.includes(c)) continue;
      const n = dn.of(c);
      if (n && n !== c && !out.some(o => o[1] === n)) out.push([c, n, en.of(c) || n]);
    }
    out.sort((x, y) => x[1].localeCompare(y[1], window.HTML_LANG[lg]));
    return (ccCache[lg] = out);
  }
  let fCountry = null, ccSel = -1, ccShown = [];
  function ccSuggest() {
    const q = fold($("rv-f-country").value.trim());
    const list = $("rv-f-clist");
    if (!q) { list.hidden = true; ccShown = []; return; }
    const all = allCountries();
    const starts = all.filter(c => fold(c[1]).startsWith(q) || fold(c[2]).startsWith(q));
    const has = all.filter(c => !starts.includes(c) && (fold(c[1]).includes(q) || fold(c[2]).includes(q)));
    ccShown = starts.concat(has).slice(0, 8);
    ccSel = ccShown.length ? 0 : -1;
    list.innerHTML = "";
    ccShown.forEach((c, i) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.className = i === ccSel ? "on" : "";
      li.innerHTML = RV.flag(c[0]) + RV.esc(c[1]);
      li.addEventListener("mousedown", e => { e.preventDefault(); ccPick(c[0]); });
      list.appendChild(li);
    });
    list.hidden = !ccShown.length;
  }
  function ccPick(code) {
    fCountry = code;
    $("rv-f-country").value = code ? RV.countryName(code) : "";
    $("rv-f-flag").innerHTML = RV.flag(code);
    $("rv-f-clist").hidden = true;
  }
  $("rv-f-country").addEventListener("input", () => { fCountry = ""; $("rv-f-flag").innerHTML = ""; ccSuggest(); });
  $("rv-f-country").addEventListener("focus", () => { if (!fCountry) ccSuggest(); else $("rv-f-country").select(); });
  $("rv-f-country").addEventListener("blur", () => {
    $("rv-f-clist").hidden = true;
    // digitou o nome inteiro sem clicar na sugestão: vale também
    if (!fCountry) {
      const q = fold($("rv-f-country").value.trim());
      const hit = allCountries().find(c => fold(c[1]) === q || fold(c[2]) === q);
      if (hit) ccPick(hit[0]); else if (!q) ccPick("");
    }
  });
  $("rv-f-country").addEventListener("keydown", e => {
    const list = $("rv-f-clist");
    if (list.hidden || !ccShown.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      ccSel = (ccSel + (e.key === "ArrowDown" ? 1 : -1) + ccShown.length) % ccShown.length;
      [...list.children].forEach((li, i) => li.classList.toggle("on", i === ccSel));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (ccSel >= 0) ccPick(ccShown[ccSel][0]);
    } else if (e.key === "Escape") list.hidden = true;
  });
  $("rv-f-stars").querySelectorAll("button").forEach(b => b.addEventListener("click", () => { fStars = Number(b.dataset.v); paintForm(); }));
  $("rv-open").addEventListener("click", () => {
    $("rv-form").hidden = false;
    $("rv-open").parentElement.hidden = true;
    $("rv-form").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("rv-form").addEventListener("submit", async ev => {
    ev.preventDefault();
    const m = $("rv-f-msg");
    const text = $("rv-f-text").value.trim();
    m.className = "rv-f-msg";
    if (!fStars || !text) { m.textContent = msg().need; m.className = "rv-f-msg err"; return; }
    $("rv-f-send").disabled = true;
    m.textContent = msg().sending;
    try {
      await RV.rpc("submit_site_review", { p_stars: fStars, p_text: text, p_name: $("rv-f-name").value.trim() || null,
        p_country: fCountry || null, p_cls: fCls || null, p_lang: RV.lang() });
      m.textContent = msg().sent;
      $("rv-f-text").value = "";
      fStars = 0; paintForm();
    } catch (e) {
      m.textContent = msg().fail;
      m.className = "rv-f-msg err";
      $("rv-f-send").disabled = false;
    }
  });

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
    paintStats(); paintCountryFilter(); paintGrid(); paintForm();
  };
  document.addEventListener("sitelang", e => apply(e.detail));
  $("year").textContent = new Date().getFullYear();
  apply(window.SITE_LANG || "pt");
  if (location.hash === "#avaliar") $("rv-open").click();
  RV.rpc("review_stats").then(s => { stats = s; paintStats(); paintCountryFilter(); }).catch(() => {});
  load(false);
})();
