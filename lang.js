// Idioma do site: um menu com o nome de cada idioma escrito nele mesmo (idioma não é país, então sem bandeira).
// A escolha fica em localStorage "lang" e vale para todas as páginas.
// Cada página escuta o evento "sitelang" para trocar os textos.
(function () {
  const LANGS = [["pt", "Português"], ["en", "English"], ["zh", "简体中文"]];
  const ok = v => LANGS.some(l => l[0] === v);
  // link com idioma fixo (?lang=en, ou as pastas /en/, /zh/, /pt/ que mandam para cá): vale mais que a escolha salva
  const param = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
  if (ok(param)) localStorage.setItem("lang", param);
  const saved = localStorage.getItem("lang");
  const nav = (navigator.language || "pt").toLowerCase();
  let cur = ok(saved) ? saved
    : nav.startsWith("pt") ? "pt" : nav.startsWith("zh") ? "zh" : "en";
  window.SITE_LANG = cur;
  window.HTML_LANG = { pt: "pt-BR", en: "en", zh: "zh-CN" };
  const globe = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5"/></svg>';
  document.querySelectorAll(".lang").forEach(box => {
    box.innerHTML = globe;
    const sel = document.createElement("select");
    sel.setAttribute("aria-label", "Idioma / Language / 语言");
    for (const [v, n] of LANGS) sel.add(new Option(n, v));
    sel.value = cur;
    sel.addEventListener("change", () => {
      cur = sel.value;
      window.SITE_LANG = cur;
      localStorage.setItem("lang", cur);
      if (param) { // troca de idioma no menu: o ?lang= do endereço acompanha, para recarregar não voltar ao antigo
        const u = new URL(location.href); u.searchParams.set("lang", cur); history.replaceState(null, "", u);
      }
      document.querySelectorAll(".lang select").forEach(s => { s.value = cur; });
      document.dispatchEvent(new CustomEvent("sitelang", { detail: cur }));
    });
    box.appendChild(sel);
  });

  // botão flutuante "Jogar a beta" em todas as páginas; some quando a seção da beta (#jogar) está na tela
  // leva para a página da beta (beta.html); na própria página da beta ele não aparece
  const FB_TXT = { pt: "Jogar a beta", en: "Play the beta", zh: "试玩测试版" };
  const addFloat = () => {
    if (document.body.classList.contains("beta-page")) return;
    const a = document.createElement("a");
    a.className = "float-beta";
    a.href = "beta.html";
    const play = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>';
    const paint = () => { a.innerHTML = play + "<span>" + FB_TXT[window.SITE_LANG || "pt"] + "</span>"; };
    paint();
    document.addEventListener("sitelang", paint);
    document.body.appendChild(a);
    const sec = document.getElementById("jogar");
    if (sec) {
      const check = () => {
        const r = sec.getBoundingClientRect();
        a.classList.toggle("hide", r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25);
      };
      addEventListener("scroll", check, { passive: true });
      addEventListener("resize", check);
      check();
    }
  };
  if (document.body) addFloat(); else document.addEventListener("DOMContentLoaded", addFloat);
})();
