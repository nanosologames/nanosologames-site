// "Ler o mapa" (Como jogar): um pedaço do mapa do jogo com os símbolos de verdade.
// Passar o mouse ou tocar num símbolo mostra ele de perto, ao lado, com o que ele quer dizer.
// Os textos das legendas ficam no HTML (data-i18n), então trocam de idioma junto com a página.
(function () {
  const box = document.getElementById("ml");
  if (!box) return;
  const cMap = document.getElementById("ml-map"), cZoom = document.getElementById("ml-zoom");
  const gm = cMap.getContext("2d"), gz = cZoom.getContext("2d");

  const NAMES = {
    pt: { casa: "Casa abandonada", celeiro: "Celeiro queimado", poco: "Poço velho", farmacia: "Farmácia saqueada", capela: "Capela do povoado", farol: "Farol", gruta: "Gruta dos morcegos", mirante: "Mirante das pedras", sos: "SOCORRO" },
    en: { casa: "Abandoned house", celeiro: "Burnt barn", poco: "Old well", farmacia: "Looted pharmacy", capela: "Village chapel", farol: "Lighthouse", gruta: "Bat cave", mirante: "Rock lookout", sos: "HELP" },
    zh: { casa: "废弃小屋", celeiro: "烧毁的谷仓", poco: "老井", farmacia: "被洗劫的药房", capela: "村庄小教堂", farol: "灯塔", gruta: "蝙蝠洞", mirante: "岩石瞭望台", sos: "求救" },
  };
  const nm = k => (NAMES[window.SITE_LANG] || NAMES.pt)[k];

  // posições em % do mapa (as mesmas do jogo)
  const L = { casa: [57, 39], celeiro: [66, 53], poco: [48, 55], farmacia: [74, 69], capela: [59, 76], farol: [88, 42], gruta: [27, 37], mirante: [43, 26] };
  const here = "celeiro", dests = ["casa", "poco", "farmacia"], visited = ["capela"], mate = "mirante";
  const tiros = ["farol", "farmacia"], radio = ["casa"], pista = ["poco"], sos = ["gruta"];

  const DOT = 0.95, DEST = 1.75, HERE = 1.4, MATE = 1.05;
  const badgeAt = (id, kind) => {
    const [x, y] = L[id], r = dests.includes(id) ? DEST : DOT, d = r + 2.0;
    return kind === "radio" ? [x - d * 0.95, y - d * 0.18] : [x + d * 0.72, y + d * 0.72];
  };
  // cada símbolo: onde ele fica (para o toque e para o zoom)
  const SYM = [
    { k: "voce", at: [L[here]] },
    { k: "destino", at: dests.map(d => L[d]) },
    { k: "visitado", at: visited.map(v => L[v]) },
    { k: "tiro", at: tiros.map(t => L[t]) },
    { k: "socorro", at: sos.map(t => L[t]) },
    { k: "radio", at: radio.map(t => badgeAt(t, "radio")) },
    { k: "pista", at: pista.map(t => badgeAt(t, "pista")) },
    { k: "parceiro", at: [L[mate]] },
  ];
  // o mesmo mapa nos dois modos: na dupla ele ganha o parceiro, o socorro e o rádio
  const DUO = ["socorro", "radio", "parceiro"];
  let duo = false;
  const shown = i => duo || !DUO.includes(SYM[i].k);
  let sel = 0, focus = SYM[0].at[0];
  const MC = [57, 51], MK = 1.4; // o mapa grande mostra só a região com os símbolos

  const img = new Image(); img.src = "img/mapa/mapa.jpg";
  const ico = new Image(); ico.src = "img/mapa/radio.png";

  function txt(g, s, x, y, size, col, align) {
    g.font = "600 " + size + "px 'Barlow Condensed', Montserrat, sans-serif"; g.textAlign = align || "center"; g.lineJoin = "round";
    g.lineWidth = Math.max(2, size * 0.22); g.strokeStyle = "rgba(0,0,0,.85)"; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y);
  }
  function disc(g, x, y, r, fill, edge, ew) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); if (edge) { g.lineWidth = ew; g.strokeStyle = edge; g.stroke(); } }
  function ring(g, x, y, r, col, w) { g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
  function badge(g, x, y, kind, s, glow) {
    const r = s * 1.3, col = kind === "radio" ? "#8fb0ff" : "#b98cff";
    if (glow >= 0) disc(g, x, y, r + s * 0.7 * glow, `rgba(143,176,255,${0.28 * glow})`);
    disc(g, x, y, r, "rgba(20,14,8,.92)", col, Math.max(1.2, s * 0.3));
    if (kind === "radio") { if (ico.complete) { const rs = r * 3.9; g.drawImage(ico, x - rs * 0.5, y - rs * 0.76, rs, rs); } }
    else { g.fillStyle = "#d4b8ff"; g.beginPath(); g.ellipse(x - r * 0.25, y + r * 0.15, r * 0.22, r * 0.38, -0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + r * 0.28, y - r * 0.2, r * 0.22, r * 0.38, 0.3, 0, 7); g.fill(); }
  }

  // desenha o mapa olhando para (cx, cy) em %, com zoom k
  function scene(g, w, h, cx, cy, k, t, mark) {
    const vw = 100 / k, vh = vw * h / w, s = w / vw;
    const P = ([x, y]) => [(x - cx) / vw * w + w / 2, (y - cy) / vh * h + h / 2];
    g.clearRect(0, 0, w, h);
    if (img.complete && img.naturalWidth) {
      const iw = img.naturalWidth / 100;
      g.drawImage(img, (cx - vw / 2) * iw, (cy - vh / 2) * iw, vw * iw, vh * iw, 0, 0, w, h);
    }
    const lw = v => Math.max(1, s * v);
    const [hx, hy] = P(L[here]);
    g.setLineDash([s * 2, s * 1.6]); g.lineWidth = Math.max(1.5, s * 0.45); g.strokeStyle = "rgba(255,207,90,.9)";
    for (const d of dests) { const [x, y] = P(L[d]); g.beginPath(); g.moveTo(hx, hy); g.lineTo(x, y); g.stroke(); }
    g.setLineDash([]);
    const fast = 0.5 + 0.5 * Math.sin(t * 10), blink = 0.5 + 0.5 * Math.sin(t * 5);
    for (const v of visited) { const [x, y] = P(L[v]); disc(g, x, y, s * DOT, "#ead9a8", "#1d1a12", lw(0.25)); txt(g, nm(v), x, y - s * 2.2, s * 2.1, "#f3ead2"); }
    dests.forEach((d, n) => {
      const [x, y] = P(L[d]), pu = 1 + 0.08 * Math.sin(t * 4 + n);
      disc(g, x, y, s * DEST * pu, "#ffcf5a", "#1d1a12", lw(0.3));
      g.font = "700 " + (s * 2.3) + "px 'Barlow Condensed', Montserrat, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillStyle = "#1d1a12"; g.fillText(String(n + 1), x, y + s * 0.1); g.textBaseline = "alphabetic";
    });
    const sos_ = duo ? sos : [], radio_ = duo ? radio : [];
    for (const id of new Set([...tiros, ...sos_, ...radio_, ...pista])) {
      const [x, y] = P(L[id]), isD = dests.includes(id);
      let r = s * (isD ? DEST : DOT);
      if (!isD) disc(g, x, y, r, tiros.includes(id) && !sos_.includes(id) ? "#ff8a50" : "#ead9a8", "#1d1a12", lw(0.25));
      if (sos_.includes(id)) {
        r += s * 0.6; g.save(); g.shadowColor = "#ff6b59"; g.shadowBlur = 6 + 12 * fast;
        ring(g, x, y, r, `rgba(255,107,89,${0.45 + 0.55 * fast})`, Math.max(2, s * 0.45)); g.restore();
        txt(g, nm("sos"), x, y - r - s * 0.9, s * 1.8, `rgba(255,150,130,${0.6 + 0.4 * fast})`);
      }
      if (tiros.includes(id)) for (let j = 0; j < 3; j++) { const ph = (t * 0.55 + j / 3) % 1; ring(g, x, y, r + s * (0.4 + ph * 3.6), `rgba(255,138,80,${0.95 * (1 - ph)})`, Math.max(1.5, s * 0.4)); }
      if (radio_.includes(id)) { const [bx, by] = P(badgeAt(id, "radio")); badge(g, bx, by, "radio", s, blink); }
      if (pista.includes(id)) { const [bx, by] = P(badgeAt(id, "pista")); badge(g, bx, by, "pista", s, -1); }
    }
    if (duo) { const [x, y] = P(L[mate]); disc(g, x, y, s * MATE, "#5b8dff", "#fff", lw(0.28)); txt(g, "Capivara", x + s * 2, y + s * 0.7, s * 2.0, "#a9c4ff", "left"); }
    disc(g, hx, hy, s * HERE * (1 + 0.08 * Math.sin(t * 3)), "#3fd0b8", "#fff", lw(0.35));
    if (mark) for (const a of SYM[sel].at) {
      const [x, y] = P(a); g.setLineDash([4, 4]); ring(g, x, y, Math.max(16, s * 5.2), "rgba(255,255,255,.85)", 1.5); g.setLineDash([]);
    }
  }

  // tamanho dos canvas acompanha a tela (nítido em tela retina)
  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const c of [cMap, cZoom, ...document.querySelectorAll(".ml-legend canvas")]) {
      const r = c.getBoundingClientRect();
      c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
    }
  }

  function show(i, at) {
    sel = i; focus = at || SYM[i].at[0];
    const k = SYM[i].k;
    document.getElementById("ml-t").innerHTML = box.querySelector(`[data-i18n="j.m.${k}.t"]`).innerHTML;
    document.getElementById("ml-d").innerHTML = box.querySelector(`[data-i18n="j.m.${k}.d"]`).innerHTML;
    btns.forEach((b, n) => b.classList.toggle("on", n === i));
  }

  // chips: um botão por símbolo (para teclado e para quem prefere tocar na lista)
  // dois grupos: o que aparece em toda partida e o que só existe no modo dupla
  const chips = box.querySelector(".ml-chips");
  const groups = ["solo", "duo"].map(g => {
    const h = document.createElement("div"); h.className = "ml-group"; h.dataset.g = g;
    const row = document.createElement("div"); row.className = "ml-row";
    chips.append(h, row);
    return row;
  });
  const btns = SYM.map((sy, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.addEventListener("click", () => show(i));
    groups[DUO.includes(sy.k) ? 1 : 0].appendChild(b);
    return b;
  });
  function paintChips() {
    btns.forEach((b, i) => { b.innerHTML = box.querySelector(`[data-i18n="j.m.${SYM[i].k}.t"]`).innerHTML; });
    chips.querySelectorAll(".ml-group").forEach(h => { h.innerHTML = box.querySelector(`[data-i18n="j.m.g.${h.dataset.g}"]`).innerHTML; });
    show(sel, focus);
  }

  // mouse/toque no mapa: o símbolo mais perto
  function pick(ev) {
    const r = cMap.getBoundingClientRect();
    const px = MC[0] + ((ev.clientX - r.left) / r.width - 0.5) * 100 / MK, py = MC[1] + ((ev.clientY - r.top) / r.height - 0.5) * 100 / MK;
    let best = -1, bd = 7, ba = null;
    SYM.forEach((sy, i) => shown(i) && sy.at.forEach(a => { const d = Math.hypot(a[0] - px, a[1] - py); if (d < bd) { bd = d; best = i; ba = a; } }));
    cMap.style.cursor = best >= 0 ? "pointer" : "default";
    if (best >= 0 && (best !== sel || ba !== focus)) show(best, ba);
  }
  cMap.addEventListener("mousemove", pick);
  cMap.addEventListener("click", pick);

  // legenda acima do mapa: cada símbolo da partida normal desenhado sozinho; tocar leva até ele no mapa
  const leg = [...document.querySelectorAll(".ml-legend li")].map(li => {
    const c = li.querySelector("canvas"), i = SYM.findIndex(s => s.k === li.dataset.k);
    li.tabIndex = 0;
    const go = () => { setMode(false); show(i); };
    li.addEventListener("click", go);
    li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    return { c, g: c.getContext("2d"), k: li.dataset.k };
  });
  function icon(g, k, w, t) {
    const s = w / 9, x = w / 2, y = w / 2;
    g.clearRect(0, 0, w, w);
    if (k === "voce") disc(g, x, y, s * HERE * 1.6 * (1 + 0.08 * Math.sin(t * 3)), "#3fd0b8", "#fff", s * 0.5);
    else if (k === "destino") {
      disc(g, x, y, s * DEST * 1.4, "#ffcf5a", "#1d1a12", s * 0.4);
      g.font = "700 " + (s * 3.2) + "px 'Barlow Condensed', Montserrat, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillStyle = "#1d1a12"; g.fillText("1", x, y + s * 0.15); g.textBaseline = "alphabetic";
    } else if (k === "visitado") disc(g, x, y, s * 1.3, "#ead9a8", "#1d1a12", s * 0.35);
    else if (k === "tiro") {
      disc(g, x, y, s * 1.1, "#ff8a50", "#1d1a12", s * 0.3);
      for (let j = 0; j < 3; j++) { const ph = (t * 0.55 + j / 3) % 1; ring(g, x, y, s * (1.5 + ph * 2.6), `rgba(255,138,80,${0.95 * (1 - ph)})`, s * 0.35); }
    } else if (k === "pista") badge(g, x, y, "pista", s * 1.9, -1);
  }

  let on = true;
  if ("IntersectionObserver" in window) new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) requestAnimationFrame(loop); }).observe(box);
  function loop(ms) {
    if (!on) return;
    const t = ms / 1000;
    scene(gm, cMap.width, cMap.height, MC[0], MC[1], MK, t, true);
    scene(gz, cZoom.width, cZoom.height, focus[0], focus[1], 4, t, false);
    for (const l of leg) icon(l.g, l.k, l.c.width, t);
    requestAnimationFrame(loop);
  }

  // chave Partida normal / Modo dupla
  const tabs = [...document.querySelectorAll(".ml-tabs button")];
  function setMode(d) {
    duo = d;
    tabs.forEach((b, n) => { b.classList.toggle("on", (n === 1) === duo); b.setAttribute("aria-pressed", String((n === 1) === duo)); });
    chips.querySelectorAll('[data-g="duo"]').forEach(h => { h.hidden = !duo; });
    groups[1].hidden = !duo;
    if (!shown(sel)) show(0); else show(sel, focus);
  }
  tabs.forEach((b, n) => b.addEventListener("click", () => { setMode(n === 1); if (duo) show(SYM.findIndex(s => s.k === "radio")); }));

  addEventListener("resize", fit);
  document.addEventListener("sitelang", () => setTimeout(paintChips, 0));
  fit();
  paintChips();
  setMode(false);
  requestAnimationFrame(loop);
})();
