// Avaliações: conversa com o Supabase do jogo (chave publicável, a mesma que o jogo usa)
// e monta as cartas. Usado pela página de avaliações, pelo selo da página inicial e pelo painel.
const RV = (function () {
  const URL_ = "https://zgjpweaspjnievytfmbw.supabase.co";
  const KEY = "sb_publishable_1YWJO4NhZJtyAnzVJVHh8A_1cnlKGjL";
  const CLS = {
    pt: { medico: "Médico", soldado: "Soldado", atleta: "Corredora", batedor: "Batedor", mateiro: "Mateiro" },
    en: { medico: "Medic", soldado: "Soldier", atleta: "Runner", batedor: "Scout", mateiro: "Woodsman" },
    zh: { medico: "医生", soldado: "士兵", atleta: "跑者", batedor: "斥候", mateiro: "丛林客" },
  };
  const TXT = {
    pt: { won: "Venceu", place: n => n + "º lugar", reply: "Nano Solo", player: "Jogador", feat: "Destaque", reviews: n => n === 1 ? "1 avaliação" : n + " avaliações" },
    en: { won: "Won", place: n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th") + " place", reply: "Nano Solo", player: "Player", feat: "Featured", reviews: n => n === 1 ? "1 review" : n + " reviews" },
    zh: { won: "获胜", place: n => "第 " + n + " 名", reply: "Nano Solo", player: "玩家", feat: "精选", reviews: n => n + " 条评价" },
  };
  const lang = () => window.SITE_LANG || "pt";
  const t = () => TXT[lang()] || TXT.pt;

  async function rpc(fn, body, token) {
    const h = { "apikey": KEY, "Content-Type": "application/json" };
    if (token) h["Authorization"] = "Bearer " + token;
    const r = await fetch(URL_ + "/rest/v1/rpc/" + fn, { method: "POST", headers: h, body: JSON.stringify(body || {}) });
    const txt = await r.text();
    let data = null;
    try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
    if (!r.ok) throw new Error((data && data.message) || "erro " + r.status);
    return data;
  }
  async function login(email, password) {
    const r = await fetch(URL_ + "/auth/v1/token?grant_type=password", {
      method: "POST", headers: { "apikey": KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error_description || d.msg || "login falhou");
    return d;
  }
  async function refresh(rt) {
    const r = await fetch(URL_ + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST", headers: { "apikey": KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: rt }) });
    const d = await r.json();
    if (!r.ok) throw new Error("sessão expirou");
    return d;
  }

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const stars = n => { n = Math.round(Number(n) || 0); return "★".repeat(n) + "<i>" + "★".repeat(5 - n) + "</i>"; };
  const avgStars = a => stars(Math.round(Number(a) || 0));
  const countryName = (cc, lg) => {
    try { return new Intl.DisplayNames([lg || lang()], { type: "region" }).of(cc); } catch (e) { return cc; }
  };
  // bandeira desenhada (emoji de bandeira não aparece no Windows)
  const flag = cc => cc ? '<img class="rv-flag" src="https://flagcdn.com/w40/' + esc(cc.toLowerCase()) + '.png" alt="" loading="lazy">' : "";
  const fmtNum = (v, lg) => Number(v).toLocaleString(window.HTML_LANG ? HTML_LANG[lg || lang()] : "pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const date = s => new Date(s).toLocaleDateString(window.HTML_LANG ? HTML_LANG[lang()] : "pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

  function meta(r) {
    const lg = lang();
    const bits = [];
    if (r.country) bits.push(flag(r.country) + esc(countryName(r.country)));
    if (r.cls && CLS[lg][r.cls]) bits.push(esc(CLS[lg][r.cls]));
    if (r.won) bits.push(esc(t().won));
    else if (r.place) bits.push(esc(t().place(r.place)));
    return bits.join(" · ");
  }
  function face(cls) {
    const ok = ["medico", "soldado", "atleta", "batedor", "mateiro"].includes(cls);
    return '<img class="face" src="img/' + (ok ? cls : "soldado") + '.jpg" alt="" loading="lazy">';
  }
  function name(r) { return r.name && r.name !== "Jogador" ? r.name : t().player; }

  function card(r) {
    const el = document.createElement("article");
    el.className = "rv-card" + (r.featured ? " feat" : "");
    el.innerHTML =
      (r.featured ? '<span class="rv-ribbon">' + esc(t().feat) + "</span>" : "") +
      '<div class="rv-who">' + face(r.cls) + '<div><div class="rv-nm">' + esc(name(r)) + '</div><div class="rv-meta">' + meta(r) + "</div></div></div>" +
      (r.text ? "<p>" + esc(r.text) + "</p>" : "") +
      '<div><span class="rv-stars">' + stars(r.stars) + '</span><span class="rv-date">' + esc(date(r.at)) + "</span></div>" +
      (r.reply ? '<div class="rv-reply"><b>' + esc(t().reply) + ":</b> " + esc(r.reply) + "</div>" : "");
    return el;
  }

  // selo da página inicial: nota média + uma frase em destaque (some se ainda não houver avaliação)
  const SEE = { pt: "Ver o que dizem →", en: "See what players say →", zh: "看看玩家怎么说 →" };
  function home(box) {
    let st = null, top = null;
    const paint = () => {
      if (!st || !st.count) { box.hidden = true; return; }
      const lg = lang();
      box.hidden = false;
      box.innerHTML = '<a class="rv-seal" href="avaliacoes.html"><span class="n">' + esc(fmtNum(st.avg)) + '</span><span><span class="rv-stars">' +
        avgStars(st.avg) + "</span><small>" + esc(t().reviews(st.count)) + " · " + esc(SEE[lg] || SEE.pt) + "</small></span></a>" +
        (top && top.text ? '<p class="rv-quote">"' + esc(top.text.length > 160 ? top.text.slice(0, 157) + "..." : top.text) + '"<span>' + esc(name(top)) +
          (top.country ? " · " + esc(countryName(top.country)) : "") + "</span></p>" : "");
    };
    Promise.all([rpc("review_stats"), rpc("public_reviews", { p_limit: 6 })]).then(([s, list]) => {
      st = s;
      top = (list || []).find(r => r.text && r.stars >= 4) || null;
      paint();
    }).catch(() => {});
    document.addEventListener("sitelang", paint);
  }
  const hb = document.getElementById("rv-home");
  if (hb) home(hb);

  return { rpc, login, refresh, esc, stars, avgStars, flag, countryName, fmtNum, date, card, meta, name, face, CLS, t, lang };
})();
