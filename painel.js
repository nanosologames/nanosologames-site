// Painel das avaliações: entra com a conta do jogo; só conta de desenvolvedor consegue ler e mexer
// (quem decide é o servidor, não esta página). A sessão fica só nesta aba (sessionStorage).
(function () {
  const $ = id => document.getElementById(id);
  let ses = JSON.parse(sessionStorage.getItem("pn_ses") || "null");
  let tab = "aguardando";
  const CLS = RV.CLS.pt;

  const save = s => { ses = s; if (s) sessionStorage.setItem("pn_ses", JSON.stringify(s)); else sessionStorage.removeItem("pn_ses"); };
  async function call(fn, body) {
    try {
      return await RV.rpc(fn, body, ses.access_token);
    } catch (e) {
      if (/JWT|expired|token/i.test(e.message) && ses.refresh_token) {
        save(await RV.refresh(ses.refresh_token));
        return await RV.rpc(fn, body, ses.access_token);
      }
      throw e;
    }
  }
  function showLogin(m) {
    $("pn-app").hidden = true;
    $("pn-login").hidden = false;
    $("pn-lmsg").textContent = m || "";
  }

  function row(r) {
    const el = document.createElement("div");
    el.className = "pn-row";
    const where = [r.country ? RV.flag(r.country) + RV.esc(RV.countryName(r.country, "pt")) : "", r.cls ? RV.esc(CLS[r.cls] || r.cls) : "",
      r.won ? "Venceu" : r.place ? r.place + "º lugar" : ""].filter(Boolean).join(" · ");
    const tags = [r.source === "site" ? "<span>PELO SITE</span>" : "", r.flagged ? '<span class="b">BARRADA</span>' : "",
      r.featured ? '<span class="f">DESTAQUE</span>' : "", r.hidden ? "<span>ESCONDIDA</span>" : "",
      !r.show_public ? "<span>SÓ ESTÚDIO</span>" : "", r.show_public && !r.approved ? "<span>AGUARDANDO</span>" : ""].join("");
    const priv = [r.confuse ? "O que confundiu: " + r.confuse : "", r.fair ? "Derrota justa: " + r.fair : "",
      r.username && r.username !== r.name ? "Conta: " + r.username : ""].filter(Boolean).join("\n");
    el.innerHTML =
      '<div class="pn-top"><span><span class="rv-stars">' + RV.stars(r.stars || 0) + "</span> &nbsp;" + RV.esc(r.name) + " · " + where + "</span>" +
      "<span>" + new Date(r.at).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + " · " + RV.esc(r.platform || "") + "</span></div>" +
      '<div class="pn-tags" style="margin-top:6px">' + tags + "</div>" +
      (r.text ? "<p>" + RV.esc(r.text) + "</p>" : '<p style="color:var(--muted)">(sem texto)</p>') +
      (priv ? '<div class="pn-priv">' + RV.esc(priv) + "</div>" : "") +
      (r.reply ? '<div class="rv-reply" style="color:var(--cream);background:rgba(246,140,18,.06)"><b>Sua resposta:</b> ' + RV.esc(r.reply) + "</div>" : "") +
      '<div class="pn-acts"></div><div class="pn-reply" hidden><textarea maxlength="600" placeholder="Resposta do estúdio (aparece embaixo da avaliação)"></textarea>' +
      '<div class="pn-acts"><button class="ok" data-a="send">Publicar resposta</button><button data-a="cancel">Cancelar</button></div></div>';
    const acts = el.querySelector(".pn-acts");
    const add = (txt, cls, fn) => { const b = document.createElement("button"); b.textContent = txt; if (cls) b.className = cls; b.addEventListener("click", fn); acts.appendChild(b); };
    const set = async p => { try { await call("admin_set_review", Object.assign({ p_id: r.id }, p)); load(); } catch (e) { alert(e.message); } };
    if (r.show_public && !r.approved && !r.flagged) add("Aprovar", "ok", () => set({ p_approved: true }));
    // privada (quem jogou sem conta ou não marcou "mostrar no site"): o estúdio pode publicar mesmo assim
    if (!r.show_public && !r.flagged && r.stars) add("Publicar no site", "ok", () => set({ p_public: true, p_approved: true, p_hidden: false }));
    if (r.flagged) add("Liberar mesmo assim", "ok", () => set({ p_flagged: false, p_approved: true }));
    if (r.hidden) add("Mostrar de novo", "ok", () => set({ p_hidden: false }));
    else add(r.show_public && !r.approved ? "Recusar" : "Esconder", "hide", () => set({ p_hidden: true }));
    // destacar só faz sentido no que vai para o site (aprovada e pública); tirar o destaque, sempre
    if (r.featured) add("Tirar destaque", "star", () => set({ p_featured: false }));
    else if (r.show_public && r.approved && !r.flagged && !r.hidden) add("★ Destacar", "star", () => set({ p_featured: true }));
    else if (r.show_public && !r.approved && !r.flagged) add("Aprovar e destacar", "star", () => set({ p_approved: true, p_featured: true }));
    const box = el.querySelector(".pn-reply");
    add(r.reply ? "Editar resposta" : "Responder", "", () => { box.hidden = false; box.querySelector("textarea").value = r.reply || ""; box.querySelector("textarea").focus(); });
    if (r.reply) add("Apagar resposta", "", () => set({ p_reply: "" }));
    box.querySelector('[data-a="send"]').addEventListener("click", () => set({ p_reply: box.querySelector("textarea").value }));
    box.querySelector('[data-a="cancel"]').addEventListener("click", () => { box.hidden = true; });
    return el;
  }

  async function load() {
    const list = $("pn-list");
    list.innerHTML = '<p style="color:var(--muted)">Carregando...</p>';
    try {
      const rows = await call("admin_reviews", { p_tab: tab, p_limit: 100 });
      list.innerHTML = "";
      if (!rows.length) list.innerHTML = '<p style="color:var(--muted)">Nada aqui.</p>';
      rows.forEach(r => list.appendChild(row(r)));
    } catch (e) {
      if (/permiss/i.test(e.message)) { save(null); showLogin("Essa conta não tem acesso ao painel."); }
      else list.innerHTML = '<p class="pn-msg">' + RV.esc(e.message) + "</p>";
    }
  }
  function open() {
    $("pn-login").hidden = true;
    $("pn-app").hidden = false;
    load();
  }

  $("pn-login").addEventListener("submit", async ev => {
    ev.preventDefault();
    $("pn-lmsg").textContent = "Entrando...";
    try {
      save(await RV.login($("pn-email").value.trim(), $("pn-pass").value));
      $("pn-pass").value = "";
      open();
    } catch (e) { $("pn-lmsg").textContent = "E-mail ou senha errados."; }
  });
  $("pn-out").addEventListener("click", () => { save(null); showLogin(); });
  $("pn-tabs").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    $("pn-tabs").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    tab = b.dataset.tab;
    load();
  }));
  if (ses) open(); else showLogin();
})();
