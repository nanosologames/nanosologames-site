// Páginas "A história" e "Como jogar": o português está no HTML; aqui fica o inglês.
// O idioma escolhido é o mesmo da primeira página (localStorage "lang").
const EN = {
  "g.nav.home": "Home", "g.nav.rv": "Reviews", "g.nav.patch": "Updates", "h.nav.how": "How to play", "h.nav.guide": "Guide", "h.nav.story": "The story",
  "g.back": "← Back to home",
  "foot.made": "Made in Brazil.",

  // A história
  "h.title": "The story",
  "h.lead": "Why sixteen people agree to enter Burnt Island.",
  "h.1t": "The world after the collapse",
  "h.1a": "There was no bomb and no invasion. The planet wore out slowly, until it could not take any more. The soil turned poor and almost nothing grows in it. The air weighs on your lungs. Clean water became rare, and nobody dares to drink what still comes out of the tap.",
  "h.1b": "Money still exists, but it buys almost nothing. A full month of work does not pay for a week of food. Those who plant do not harvest, and those who work do not eat.",
  "h.2t": "The walls",
  "h.2a": "The people who had money when everything started to fall apart locked themselves inside walled cities. Inside there is clean water, food, hospitals and light all night long. The walls are too high to climb, and the gates only open for those who are invited.",
  "h.2b": "Everyone else stays outside.",
  "h.3t": "The show",
  "h.3a": "Every so often, the big screens in the outer districts announce a new season of Burnt Island. Sixteen people are taken by boat to the island itself, an isolated piece of land that catches fire every season. Cameras hidden in the trees broadcast everything.",
  "h.3b": "Whoever gets out alive wins what no money outside the walls can buy: a guaranteed life, for themselves and their family.",
  "h.3c": "And outside, everyone is watching.",
  "h.4t": "Who goes in",
  "h.4a": "Nobody is forced. Even so, the sign-up lines wrap around the block. Whoever signs the contract has already tried everything: the soldier without an army, the doctor without a hospital, the runner with nowhere left to run, the woodsman who knows every plant and still goes hungry.",
  "h.4b": "They all know only one comes back. Each of them thinks it could be them.",
  "h.5t": "The island",
  "h.5a": "Burnt Island has an abandoned village, a military base, a looted pharmacy, thick forest, a swamp, a lake and a waterfall. It has jaguars, anacondas, alligators, boars and snakes. And it has the fire, which spreads every round and pushes everyone toward the same place.",
  "h.5b": "There are no walls there. There is only whoever is still standing.",
  "h.cta": "How the island works",

  // Como jogar
  "j.title": "How to play",
  "j.lead": "First the basics for your first match. Then, for those who want to go deep, the logic of the island: what every sound, every place and every clue is telling you.",
  "j.toc.1": "The basics", "j.toc.2": "The logic of the island",
  "j.b.title": "The basics",
  "j.b.1t": "Pick your survivor.", "j.b.1": "Each one has an edge and a price. There is no best one: there is the one that fits the way you play.",
  "j.b.2t": "Land on the island.", "j.b.2": "The boat passes a few spots and you choose where to get off.",
  "j.b.3t": "Search.", "j.b.3": "Hold the search button and the cards on the ground show up one by one. Picking up, eating, reloading and healing all use your search time. The longer you search, the more noise you make.",
  "j.b.4t": "Stay on your feet.", "j.b.4": "Health, hunger and thirst drop over time. When hungry or thirsty you hit weaker, and when they run out you start losing health.",
  "j.b.5t": "Fight or run.", "j.b.5": "Your weapons attack in the order they sit in your attack slots. Sometimes the best move is to heal or run away.",
  "j.b.6t": "Move on before the fire.", "j.b.6": "Every round you choose the next place. Every so often a part of the island burns, and the smoke warns you one round before. In the end, everyone meets in the same place.",
  "j.l.title": "The logic of the island",
  "j.l.intro": "Nothing on the island happens by chance. Whoever pays attention knows where to look, when to leave and who is nearby.",
  "j.l.1t": "Every place has its own loot",
  "j.l.1": "The place's art already tells you what may show up. The military base, the helipad and the arsenal hold rifles, vests and grenades. The pharmacy has medicine. Houses and the village have pistols, canned food and chips. The forest has mangoes, machetes and bows. Near the water there are fishing rods and cans.",
  "j.l.2t": "Noise is everything",
  "j.l.2": "Searching for long, forcing a box, cooking and even opening a bag of chips make noise. Too much noise draws a big animal or someone from a nearby place, and whoever was already coming for you arrives faster. If the forest suddenly goes quiet, a predator is prowling: get out.",
  "j.l.3t": "Listen to the island",
  "j.l.3": "Gunshots near you show up as a warning and orange waves on the map: there was a fight there, and maybe someone is hurt. Firing without a silencer scares the animals away, but tells everyone where you are.",
  "j.l.4t": "Water and rain",
  "j.l.4": "Where there is a river, a lake or the sea, you can fish. Freshwater fish bite more; sea fish fill you up more, but the salt makes you thirsty. Well water comes out clean. River, lake and rain water must be boiled before drinking. In the places where it rains, a can left behind may fill up on its own.",
  "j.l.5t": "Hunt and cook",
  "j.l.5": "A slain animal leaves meat. Raw meat and fish fill you up little and make you sick, which costs health. Cooked, they go much further and keep hunger away for a while. To cook you need a camp stove; with a lighter it is much faster, but the fire makes noise.",
  "j.l.6t": "Every food has its use",
  "j.l.6": "Canned food keeps you going. Mangoes fight hunger and thirst at the same time. Chips are quick, but noisy and make you thirsty. Meat and fish are worth more once cooked. Clean water is the only thing that really quenches thirst.",
  "j.l.7t": "Trails",
  "j.l.7": "Whoever leaves a place leaves clues behind: a footprint, blood, an empty can, a bullet casing, a forced box. Pick up the clue and hold Track. If the person is still there, you strike first. If they are gone, the map shows where they went. Whoever is being tracked only hears footsteps at the very end.",
  "j.l.8t": "Animals and trophies",
  "j.l.8": "The jaguar, the anaconda, the caiman and the boar pack live in certain corners of the island and leave trails when they move. The big ones drop trophies: the jaguar's tooth raises your damage against people, the caiman's hide protects you, the anaconda's skin keeps hunger away and the pit viper's venom poisons blades and arrows. The hunting map shows where each one lives.",
  "j.l.9t": "Traps and bait",
  "j.l.9": "An armed trap catches whoever comes tracking you or searches loudly in your place, and you strike first. Blood from slain animals becomes bait: drop it and it turns into a fake trail pointing wherever you want.",
  "j.l.10t": "The fire rules",
  "j.l.10": "Every few rounds a part of the island burns, always from the outside in. The smoke warns you one round before. Whoever stays in the fire has a few seconds to get out. In the end only one place is left, and whoever is still alive meets there.",
  "j.toc.3": "Reading the map",
  "j.m.title": "Reading the map",
  "j.m.intro": "Every symbol on the map tells you something. Hover over or tap a symbol to see it up close and what it means.",
  "j.m.voce.s": "where you are right now", "j.m.destino.s": "where you can go this round", "j.m.visitado.s": "where you have already been",
  "j.m.tiro.s": "someone fired there last round", "j.m.pista.s": "where one of your clues leads",
  "j.m.tab.solo": "Regular match", "j.m.tab.duo": "Duo mode",
  "j.m.g.solo": "In every match", "j.m.g.duo": "Duo mode only",
  "j.m.voce.t": "You", "j.m.voce.d": "The teal dot is where you are right now. The dashed lines go from it to the places you can reach.",
  "j.m.destino.t": "Destinations", "j.m.destino.d": "The numbered yellow dots are the places you can go to this round. Click the number, or press its key, to travel.",
  "j.m.visitado.t": "Known place", "j.m.visitado.d": "A light dot with the name above it: a place you have already been to.",
  "j.m.tiro.t": "Gunshots", "j.m.tiro.d": "Orange waves coming out of a place: someone fired there in the last round. There was a fight, and maybe someone is hurt. On a destination, the waves also warn of noise coming from there.",
  "j.m.socorro.t": "Help", "j.m.socorro.d": "A red ring blinking fast: your duo partner called for help over the radio and is right there.",
  "j.m.radio.t": "Radio message", "j.m.radio.d": "The little radio next to a place means your partner sent a heads-up about it, like an item they saw there. The mark goes away when the round turns, or sooner if someone takes the item or you search the place.",
  "j.m.pista.t": "Clue", "j.m.pista.d": "The footprint marks the place a clue you are carrying leads to. Go there and hold Track.",
  "j.m.parceiro.t": "Partner", "j.m.parceiro.d": "The blue dot with a name is your duo partner.",
  "j.cta.p": "Want the game's numbers, item by item, animal by animal?",
  "j.cta.btn": "Open the island guide",
};

const PT = {};
document.querySelectorAll("[data-i18n]").forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
const TITLE_PT = document.title;
const TITLE_EN = document.body.dataset.titleEn || TITLE_PT;
let lang = window.SITE_LANG || "pt";
const ZHD = typeof ZH !== "undefined" ? ZH : {};

function applyLang() {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = lang === "en" ? TITLE_EN : lang === "zh" ? (ZHD[document.body.dataset.zhTitle] || TITLE_EN) : TITLE_PT;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = (lang === "en" ? EN[k] : lang === "zh" ? ZHD[k] : PT[k]) ?? PT[k];
  });
  const lg = document.getElementById("bi-logo");
  if (lg) lg.src = lg.dataset[lang] || lg.dataset.en;
}
document.addEventListener("sitelang", e => { lang = e.detail; applyLang(); });

document.getElementById("year").textContent = new Date().getFullYear();
applyLang();
