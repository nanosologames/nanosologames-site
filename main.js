// ------------------------------------------------------------------
// LINKS: preencha aqui quando tiver. Link vazio = o botão some ou fica "em breve".
// ------------------------------------------------------------------
const LINKS = {
  catarse: "https://catarse.com.br/burntisland",          // página da campanha no Catarse
  trailer: "https://www.youtube.com/watch?v=YeSf0S08aJU",          // link do trailer no YouTube (https://www.youtube.com/watch?v=...)
  youtube: "https://www.youtube.com/@nanosologames",          // canal da Nano Solo Games
  instagram: "https://www.instagram.com/nanosologames/",
  tiktok: "https://www.tiktok.com/@nanosologames",
  steam: "",
  apoiase: "https://apoia.se/nanosologames",   // apoio do público brasileiro (site em PT)
  kofi: "https://ko-fi.com/nanosologames", // apoio do público de fora (site em EN). Vazio = o EN mostra o Apoia.se
  // beta no navegador. Vazio = o botão fica "Em breve". Quando a beta abrir: "https://nanosologames.itch.io/burnt-island"
  beta: "beta.html", // página da beta do site (ela leva ao jogo no itch: https://nanosologames.itch.io/burnt-island)
};
// Meta da seção "Jogue a beta" (em reais). Atualize "raised" à mão com o que já entrou.
const GOAL = { target: 600, raised: 0 };
const CAMPAIGN_START = new Date("2026-12-15T19:00:00-03:00");
const CAMPAIGN_END = new Date("2027-01-22T23:59:00-03:00");

// ------------------------------------------------------------------ textos em inglês
// (o português é o que está no HTML)
const EN = {
  "nav.game": "Burnt Island", "nav.guide": "Guide", "nav.patch": "Updates", "nav.rv": "Reviews", "nav.support": "Support", "nav.studio": "The studio",
  "guide.p": "Want to know how the island works inside? The survivors, the items, the wildlife and the notes of every update, with the game's numbers.",
  "guide.btn": "Open the island guide",
  "hero.kicker": "Independent studio from Brazil",
  "hero.lead": "Games made by one person, with a lot of stubbornness and the wish to play together with a lot of people. The first one is on its way.",
  "hero.cta": "Meet Burnt Island",
  "bi.tag": "In development",
  "bi.lead": "A card battle royale with survival elements. Build your arsenal from what you find, combine items and use mechanics you will not find anywhere else. 16 players, and only one will survive.",
  "bi.support": "Back it on Catarse", "bi.trailer": "Watch the trailer",
  "how.title": "Every match is a new island",
  "how.1t": "Pick your survivor.", "how.1": "Each class has an edge and a price to pay.",
  "how.2t": "Search the island.", "how.2": "Every place hides weapons, food, medicine and danger. The longer you search, the more noise you make.",
  "how.3t": "Fight with the cards you have.", "how.3": "Animals and other players. The winner is whoever knows when to strike, heal or run.",
  "how.4t": "Run from the fire.", "how.4": "Every round the island burns a little more and pushes everyone to the same place.",
  "trailer.soon": "Trailer coming soon",
  "cls.title": "The survivors",
  "cls.medico": "Medic", "cls.medico.p": "Heals go further and take less time. Can tell if a blood trail is human or animal.", "cls.medico.c": "Hits weaker with weapons.",
  "cls.soldado": "Soldier", "cls.soldado.p": "More damage with firearms and reloads in half the time.", "cls.soldado.c": "Gets thirsty faster.",
  "cls.atleta": "Runner", "cls.atleta.p": "More time on every search, runs away before anyone else and takes less from animals.", "cls.atleta.c": "Gets hungrier and thirstier.",
  "cls.mateiro": "Woodsman", "cls.mateiro.p": "Knows the bush: less hunger and thirst, and hits harder with knife and machete.", "cls.mateiro.c": "Not a good shot.",
  "cls.batedor": "Scout", "cls.batedor.p": "A people hunter: tracks faster, steps lightly and finds the clues first.", "cls.batedor.c": "Starts with less health.",
  "fauna.title": "The island hunts too", "fauna.onca": "Jaguar", "fauna.jararaca": "Pit viper", "fauna.jacare": "Caiman",
  "sup.kicker": "Support the project", "sup.q1": "Want to play?", "sup.c1t": "Get the game on Catarse", "sup.q2": "Want to help right now?", "perks.from": "From R$ 5", "perks.1": "Closed tests before everyone else", "perks.2": "Behind-the-scenes devlog", "perks.3": "Vote on what comes next", "perks.4": "Your name in the credits", "sup.c2t": "Back us on Apoia.se", "sup.title": "Help Burnt Island get off the island",
  "sup.p1": "The game is not on sale yet. The Catarse campaign starts on December 15, 7 pm (Brasília time), and backers get the game, a spot in the credits and can get physical rewards, like numbered 3D printed statues. It is all or nothing: the money only arrives if the goal is reached.",
  "sup.p2": "Backers get the game, a spot in the credits and can get physical rewards, like numbered 3D printed statues.",
  "sup.btn": "Go to Catarse", "sup.monthly": "Support us on Apoia.se", "sup.p3": "No need to wait for the campaign. On Apoia.se you can help the studio right now, follow the behind-the-scenes devlog and join the closed tests of new versions.",
  "cd.before": "The campaign starts in", "cd.live": "The campaign ends in", "cd.over": "The campaign has ended. Thank you!",
  "cd.d": "days", "cd.h": "hours", "cd.m": "min", "cd.s": "sec",
  "about.kicker": "The studio", "about.title": "Small in size, big in will",
  "about.p1": "An independent Brazilian studio that started with one person. Burnt Island is our first bet: a card battle royale built to be competed in, watched and played in tournaments.",
  "about.p2": "The next step is to stop being solo: hire programmers, artists and animators and build a competitive games studio in Brazil.",
  "ai.title": "About the game's art",
  "ai.p1": "Burnt Island's current art was generated with artificial intelligence. Without it the project would not exist: today my only income comes from the 3D prints I make, and it does not cover the monthly costs yet.",
  "ai.p2": "We don't want to take anyone's job. If the game works out, we will hire artists to redo the art in a future update.",
  "foot.made": "Made in Brazil.",
  "soon": "coming soon",
  "nav.play": "Play", "nav.story": "Story",
  "beta.kicker": "Open beta", "beta.title": "Play the beta",
  "beta.p": "Free, right in your computer's browser. Play solo against the bots or create an account to play online with friends and join ranked.",
  "beta.btn": "Play now", "beta.soon": "Coming soon",
  "beta.how": "How to play", "beta.story": "The story", "beta.guide": "Island guide",
  "goal.kicker": "Enjoying the game?", "goal.title": "Help Burnt Island reach Steam",
  "goal.p": "The beta is free and will stay free. If you liked it, any amount helps cover what has already been spent to take the game to Steam.",
  "st.kicker": "The story", "st.title": "The world broke. The island is the last way out.",
  "st.p": "The soil no longer grows food, clean water is gone and money buys almost nothing. Those who could locked themselves behind walls. Outside, all that is left is a TV show: sixteen people dropped on an island, and whoever gets out alive secures their family's life.",
  "st.btn": "Read the story",
  "goal.of": "of", "goal.btn": "Support us on Ko-fi",
  "kofi.btn": "Support us on Ko-fi", "kofi.c2t": "Back us on Ko-fi", "kofi.from": "From US$ 3",
  "kofi.p3": "No need to wait for the campaign. On Ko-fi you can help the studio right now, follow the behind-the-scenes devlog and join the closed tests of new versions.",
  "goal.note": "Burnt Island's current art was generated with artificial intelligence. Every amount above the goal goes to hiring artists and illustrators, who will redo the game's art while keeping today's look, and animators and visual effects artists, to give the game new animations.",
  "fut.kicker": "Where we want to go", "fut.title": "A game for the whole world to play and compete in",
  "fut.p": "Burnt Island was born as a new way to play battle royale: with cards, reading the island and making decisions, instead of aim and reflexes. We want to take this idea far. The plan is to make it a competitive game, played all over the world, with fair ranked play and matches anyone can follow.",
  "fut.1t": "Online tournaments", "fut.1": "Championships open to the community, from anywhere.",
  "fut.2t": "Regional tournaments", "fut.2": "Competitions by region and by country, to find the best players in each place.",
  "fut.3t": "Global in-person tournaments", "fut.3": "The best of each region face to face, at a live event with an audience, for the world title.",
  "fut.note": "It is a long road. Everyone who plays, shares and supports helps us get there.",
  // vídeos da beta no início
  "b.clips.title": "What waits for you on the island",
  "b.c1t": "Hunt and cook",
  "b.c1": "Raw meat barely fills you and makes you sick. Roasted on the camp stove, it keeps hunger away much longer.",
  "b.c2t": "Bow and arrows",
  "b.c2": "Regular, poisoned or fire arrows. Each one punishes in its own way.",
  "b.c3t": "The island fights back",
  "b.c3": "The pit viper bites and poisons. Jaguars, anacondas and caimans are out there too.",
  "b.c7t": "Track them",
  "b.c7": "Found a footprint? Hold Track and the map shows where that person went.",
  "b.c4t": "Go fishing",
  "b.c4": "Where there is water, hold Fish. Sometimes a fish bites, sometimes you pull up a can.",
  "b.c5t": "Silencer",
  "b.c5": "Fit it on the pistol and shoot without giving away where you are.",
  "b.c6t": "Boil the water",
  "b.c6": "Water from a can may be bad. Boiled on the camp stove, it becomes clean water.",
  "b.c8t": "Force the crate",
  "b.c8": "A locked crate holds good loot, but forcing it is loud. And noise draws animals.",
  "b.c9t": "Watch where you reach",
  "b.c9": "Cabinets, drawers and strange noises can hide spiders and scorpions. The bite is venomous.",
  "clips.play": "Play the free beta",
};
const PT_EXTRA = { "cd.live": "A campanha termina em", "cd.over": "A campanha terminou. Obrigado!", "soon": "em breve", "beta.soon": "Em breve" };

const PT = {};
const TITLE_PT = document.title;
document.querySelectorAll("[data-i18n]").forEach(el => { PT[el.dataset.i18n] = el.textContent; });
Object.assign(PT, PT_EXTRA);
let lang = window.SITE_LANG || "pt";
const ZHD = typeof ZH !== "undefined" ? ZH : {};
const t = k => (lang === "en" ? EN : lang === "zh" ? ZHD : PT)[k] ?? PT[k] ?? k;

function applyLang() {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = lang === "zh" && ZHD._title ? ZHD._title : TITLE_PT;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  const lg = document.getElementById("bi-logo"); lg.src = lg.dataset[lang] || lg.dataset.en;
  setupSupport();
  tick();
}
document.addEventListener("sitelang", e => { lang = e.detail; applyLang(); });

// ------------------------------------------------------------------ links
function setupLinks() {
  for (const id of ["btn-catarse", "btn-catarse2"]) {
    const a = document.getElementById(id);
    if (LINKS.catarse) { a.href = LINKS.catarse; a.target = "_blank"; a.rel = "noopener"; }
    else if (id === "btn-catarse2") a.classList.add("off");
  }
  const m = LINKS.trailer.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  if (m) {
    document.getElementById("video").innerHTML =
      `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Burnt Island trailer" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  }
}

// apoio contínuo: Apoia.se no site em português, Ko-fi no site em inglês (quando existir)
function setupSupport() {
  const useKofi = lang !== "pt" && LINKS.kofi;
  const ap = document.getElementById("btn-apoiase");
  const url = useKofi ? LINKS.kofi : LINKS.apoiase;
  if (url) { ap.href = url; ap.target = "_blank"; ap.rel = "noopener"; ap.style.display = ""; } else ap.style.display = "none";
  if (useKofi) {
    ap.textContent = t("kofi.btn");
    document.querySelector('[data-i18n="sup.c2t"]').textContent = t("kofi.c2t");
    document.getElementById("perks-from").textContent = t("kofi.from");
    document.querySelector('[data-i18n="sup.p3"]').textContent = t("kofi.p3");
  }
  // jogue a beta + meta
  const beta = document.getElementById("btn-beta");
  if (LINKS.beta) {
    beta.href = LINKS.beta;
    if (/^https?:/.test(LINKS.beta)) { beta.target = "_blank"; beta.rel = "noopener"; }
    beta.classList.remove("off");
  }
  else { beta.textContent = t("beta.soon"); beta.classList.add("off"); }
  const gb = document.getElementById("btn-goal");
  if (url) { gb.href = url; gb.target = "_blank"; gb.rel = "noopener"; gb.style.display = ""; } else gb.style.display = "none";
  gb.textContent = useKofi ? t("kofi.btn") : t("goal.btn");
  const brl = v => "R$ " + Number(v).toLocaleString("pt-BR");
  document.getElementById("goal-raised").textContent = brl(GOAL.raised);
  document.getElementById("goal-target").textContent = brl(GOAL.target);
  document.getElementById("goal-fill").style.width = Math.min(100, GOAL.raised / GOAL.target * 100) + "%";
  const names = { youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok", x: "X", steam: "Steam", catarse: "Catarse", apoiase: "Apoia.se", kofi: "Ko-fi" };
  const soc = document.getElementById("social");
  soc.innerHTML = "";
  for (const k of ["youtube", "instagram", "tiktok", "x", "steam", "catarse", useKofi ? "kofi" : "apoiase"]) {
    if (!LINKS[k]) continue;
    const a = document.createElement("a");
    a.href = LINKS[k]; a.target = "_blank"; a.rel = "noopener"; a.textContent = names[k];
    soc.appendChild(a);
  }
}

// ------------------------------------------------------------------ contagem
function tick() {
  const now = new Date();
  const live = now >= CAMPAIGN_START;
  const target = live ? CAMPAIGN_END : CAMPAIGN_START;
  let s = Math.max(0, Math.floor((target - now) / 1000));
  const label = document.getElementById("cd-label");
  if (live && s === 0) { label.textContent = t("cd.over"); document.querySelector(".cd-grid").style.display = "none"; return; }
  label.textContent = t(live ? "cd.live" : "cd.before");
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60);
  document.getElementById("cd-d").textContent = d;
  document.getElementById("cd-h").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-m").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-s").textContent = String(s % 60).padStart(2, "0");
}

document.getElementById("year").textContent = new Date().getFullYear();
setupLinks();
applyLang();
setInterval(tick, 1000);

// vídeos da beta no início: só carregam e tocam quando aparecem na tela (o início continua leve)
(function () {
  const vids = document.querySelectorAll(".clips-home video");
  if (!vids.length) return;
  if (!("IntersectionObserver" in window)) { vids.forEach(v => { v.preload = "auto"; v.play().catch(() => {}); }); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: "200px 0px" });
  vids.forEach(v => io.observe(v));
})();
