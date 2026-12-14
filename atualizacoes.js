// Atualizações: o português está no HTML; aqui fica o inglês.
// O idioma escolhido é o mesmo das outras páginas (localStorage "lang").
const EN = {
  "g.nav.home": "Home", "a.nav.guide": "Guide", "a.nav.now": "Current update", "a.nav.hist": "History",
  "g.back": "← Back to home",
  "a.title": "Updates",
  "a.lead": "The island changes almost every day. Everything that came in, went out or was tuned is here, newest first.",
  "a.f1": "updates", "a.f2": "changes listed", "a.f3": "first version",
  "a.now": "Current update", "a.hist": "History", "a.tag": "Current",

  "u.6.title": "Bow, fishing and traps", "u.6.date": "December 12, 2026",
  "u.6.h1": "Bow and arrows",
  "u.6.a": "Bow: silent, the shot calls no one. Every shot uses an arrow from your backpack.",
  "u.6.b": "Poison arrows hit twice. Fire arrows burn for two turns.",
  "u.6.c": "Lighter: lights the arrow, in a fight or out of it, and speeds up cooking on the stove.",
  "u.6.h2": "Fishing",
  "u.6.d": "The fishing rod replaces the fishing kit. Where there is water, hold the Fish button: the rod shows up in first person and the bobber tells you when a fish bites.",
  "u.6.e": "Let go and it stops. If you hear someone coming, drop the rod and leave.",
  "u.6.f": "You don't always catch something. Sometimes the line brings up a can of water, which needs boiling on the stove.",
  "u.6.g": "Every place with water has 3 good catches. The stock comes back slowly, one per round.",
  "u.6.h": "Empty can: fill it where there is water and boil it on the stove to get clean water.",
  "u.6.h3": "Hunting and traps",
  "u.6.i": "Hunting trap: hold to set it. Whoever tracks you there, or searches loudly in that place, steps in it: loses health, bleeds and you strike first.",
  "u.6.j": "Bait: you can drop blood during the search and pull trackers where you want them.",
  "u.6.k": "Hunting map: in your backpack, it shows on the map where the jaguar, the caiman and the anaconda live. It comes from forced crates.",
  "u.6.l": "The boar pack roams the island and leaves a trail. Hunted, it leaves boar meat, which goes less far than big game.",
  "u.6.h4": "Wildlife",
  "u.6.m": "Animals only answer very loud noise, around 80 on the bar. In some searches an animal guards the good loot and attacks when you reveal it.",
  "u.6.n": "The jararaca bites weaker and its bleeding stops when the fight ends. The venom stays: finding the antidote is part of it.",
  "u.6.o": "The caiman hits less than the jaguar. The rifle no longer kills the jaguar outright: she runs.",
  "u.6.p": "Antidote spread by theme: pharmacy, swamp, village, riverside homes and the places that last until the final fire.",
  "u.6.q": "Every animal has its own sound in fights, and the jararaca and anaconda attacks are now animated.",
  "u.6.h5": "Survivors",
  "u.6.r": "The Scout becomes a manhunter: tracks people 40% faster, and whoever he follows only notices at the end.",
  "u.6.s": "Woodsman: 15% more damage with blades, knife and machete. With jararaca venom on the machete, that is his combo. Hunger and thirst now drop 25% slower, with no bonus on food.",
  "u.6.t": "Medic: defibrillator. Only he can use it: he comes back once with 30 health, no bleeding and no venom.",
  "u.6.h6": "Search and fights",
  "u.6.u": "Drawers and cabinets in buildings: one click opens them, with little noise. But a spider or a scorpion may be inside.",
  "u.6.v": "Filling food: after roasted meat, roasted fish or canned food, hunger drops slower for a few rounds.",
  "u.6.w": "Meetings are 50/50. Hiding no longer gives the first strike: only tracking and the trap do.",
  "u.6.x": "A shot in a fight leaves a casing on the ground, and the dead no longer leave trails.",
  "u.6.y": "After winning a fight, you go back to searching the same place.",
  "u.6.h7": "Account, friends and looks",
  "u.6.z": "Sign in right after the intro. Without an account, you can play solo.",
  "u.6.aa": "Named rooms in a list, Overall and Friends ranking, and a friends bar in the lobby.",
  "u.6.ab": "New frames and buttons, an avatar ring picked in the collection and animal avatars unlocked by hunting each one.",
  "u.6.ac": "Recorded sounds of jungle, sea, rain, footsteps on dirt and gunshots heard from afar.",
  "u.6.ad": "On mobile, dragging your finger no longer opens the card menu by mistake.",

  "u.5.title": "Camp stove, binoculars and the dropped backpack", "u.5.date": "December 11, 2026",
  "u.5.h1": "Tools, a new category", "u.5.h2": "Food", "u.5.h3": "Fights and loot", "u.5.h4": "Tracking", "u.5.h5": "Match", "u.5.h6": "Fixes and visuals",
  "u.5.a": "Tools give no damage or health bonus: just by being in your backpack, they change what you can do.",
  "u.5.b": "Binoculars: at the start of every fight against a person, a lens shows their 3 consumables. It costs no turn.",
  "u.5.c": "Camp stove: cooks meat and fish during the search. Cooking makes a little noise.",
  "u.5.d": "Fishing kit: you find fish when searching places with water.",
  "u.5.e": "New: chips, mango, raw meat and fish. Chips fill you up, but make you thirsty and make noise when opened. The mango gives food and water.",
  "u.5.f": "Eating raw gives a light nausea that takes a little health for a few seconds. Cooked on the stove, meat and fish go much further.",
  "u.5.g": "The jaguar, the caiman, the anaconda and the boars leave meat when they die.",
  "u.5.h": "Fewer cans of food scattered around the island.",
  "u.5.i": "Your opponent's weapons are visible from the start of the fight. Consumables stay hidden.",
  "u.5.j": "Whoever falls away from you leaves a dropped backpack with half of what they carried, picked at random. It sits at the bottom of the pile: it only shows up for those who search a long time, with the noise already drawing the jungle's attention.",
  "u.5.k": "Whoever you take down yourself still drops everything, as before.",
  "u.5.l": "With a clue in your backpack you can track anywhere. If its owner isn't there, the game tells you nobody is around.",
  "u.5.m": "Each clue is good for 3 tries.",
  "u.5.n": "Not everyone in the same place runs into each other: sometimes each one stays in a corner. When the meeting happens, the footsteps take longer to arrive.",
  "u.5.o": "An animal that shows up without noise only arrives after a few seconds of searching, never the moment you walk in.",
  "u.5.p": "Back button: if you hit Move on early, you can go back to the same place with the time you had left.",
  "u.5.q": "Places with smoke have a slightly higher chance of a bandage or a medkit, for those brave enough to go in.",
  "u.5.r": "Killed big animals were not leaving loot. Fixed.",
  "u.5.s": "The bandage has a new animation: the roll really wraps.",
  "u.5.t": "The Nano Solo Games intro is cleaner, and the XP ring now starts at the level badge.",

  "u.1.title": "The island is alive", "u.1.date": "December 10, 2026",
  "u.1.h1": "Wildlife", "u.1.h2": "Trophies", "u.1.h3": "Hunger and thirst", "u.1.h4": "Match",
  "u.1.a": "The jaguar, the anaconda and the caiman now roam their area and sometimes leave trails. You can hunt them by following the trails.",
  "u.1.b": "A killed animal is gone for 2 rounds, and the whole island hears about it.",
  "u.1.c": "With low noise, animals no longer come after you.",
  "u.1.d": "New: Caiman hide, take 10% less damage. Replaces the Caiman tooth.",
  "u.1.e": "Anaconda skin: trades the 5% damage for hunger dropping 25% slower.",
  "u.1.f": "The bars drop little by little during the search, instead of all at once at the end of the round.",
  "u.1.g": "An empty bar takes 2 health every 4 seconds, with an on-screen warning.",
  "u.1.h": "Below 30, the bar flashes and you get a warning.",
  "u.1.i": "Soldier: the weakness is now thirst only (30% more), no longer hunger.",
  "u.1.j": "With 3 or more alive, the fire stops at 2 places. When 2 are left, it closes in to 1 place, so the match always has an end.",
  "u.1.k": "Online: if whoever keeps the island's clock drops, another player takes over and the match goes on.",
  "u.1.l": "New on-screen menu button, for players on mobile.",
  "u.1.m": "New art for the antidote, the anaconda skin, the caiman hide and the animal trails.",
  "u.4.h1": "Weapons", "u.4.h2": "Tension",
  "u.4.a": "The big predator circles before it strikes: the jungle goes quiet, and there is little time left to get out.",
  "u.4.b": "New: the wandering spider and the scorpion, hidden among things. They sting the hand of whoever is searching.",
  "u.4.c": "The jararaca bite poisons, and the poison keeps working after the fight. New item: antidote.",
  "u.4.d": "Animals always strike first. The anaconda has less health and more strength; the caiman shrugs off more bullets.",
  "u.4.e": "Trophies are hidden: the fight doesn't announce who carries what.",
  "u.4.f": "Silencer with a fitting animation: 4 less damage, but the shot makes no noise.",
  "u.4.g": "An unsilenced shot scares the animals away, and the jaguar runs from the rifle.",
  "u.4.h": "Footsteps that grow as someone gets closer, a heartbeat when health is low and a tick in the last 5 seconds.",
  "u.4.i": "New Noise card: something moved nearby. It may be a stash with items, or not.",
  "u.4.j": "Victory with a celebration, and your XP climbs in front of you at the end of the match.",

  "u.3.title": "A new look", "u.3.date": "December 9, 2026",
  "u.3.h1": "Art", "u.3.h2": "Fire", "u.3.h3": "Gameplay", "u.3.h4": "Profile and language",
  "u.3.a": "Every place on the island, the survivors and the animals were redrawn in a graphic novel style.",
  "u.3.b": "Rain with sound in the rainy places.",
  "u.3.c": "Each survivor got their own color. The Athlete became the Runner.",
  "u.3.d": "New fire on the map, with flames, embers and smoke.",
  "u.3.e": "The smoke thickens in the warning round. When the fire arrives, you have 4 seconds to get out.",
  "u.3.f": "Screen edges: red while bleeding, green when poisoned, smoke and flames when the fire is close.",
  "u.3.g": "Animations when using bandages, medkits, water and food.",
  "u.3.h": "Holding the click on a gun reloads it.",
  "u.3.i": "Poisoned knife: every hit takes 3 health per turn for 3 turns.",
  "u.3.j": "Forcing a crate has an animation and a bar.",
  "u.3.k": "Profile with level, XP, proficiency per survivor and match history.",
  "u.3.l": "Lobby with Solo, With friends and Ranked (coming soon).",
  "u.3.m": "The whole game in English, with a language switch in the options.",

  "u.2.title": "Play with friends", "u.2.date": "December 8, 2026",
  "u.2.a": "Friends, room invites and who is online.",
  "u.2.b": "Network matches: synced rounds, meetings when you arrive where someone is, and real fights between players.",
  "u.2.c": "Clues go into your backpack, and Tracking is born.",
  "u.2.d": "Loading screen with all 16 players.",
  "u.2.e": "Keyboard on mobile, iPhone included.",
  "u.2.f": "Automatic reconnection if the connection drops.",

  "u.0.title": "First version", "u.0.date": "December 7, 2026",
  "u.0.a": "Burnt Island playable in the browser.",
  "u.0.b": "Accounts, rooms with a code and a ranking.",
  "u.0.c": "Full sound: music, effects and the island's ambience.",

  "foot.made": "Made in Brazil.",
};

const PT = {};
document.querySelectorAll("[data-i18n]").forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
let lang = localStorage.getItem("lang") || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");

function applyLang() {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.title = document.body.dataset[lang === "en" ? "titleEn" : "titlePt"];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = (lang === "en" ? EN[k] : PT[k]) ?? PT[k];
  });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  const lg = document.getElementById("bi-logo"); lg.src = lg.dataset[lang];
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; localStorage.setItem("lang", lang); applyLang();
}));

// os números do topo saem da própria página: quantas atualizações e quantas mudanças listadas
document.getElementById("n-up").textContent = document.querySelectorAll(".g-patch").length;
document.getElementById("n-ch").textContent = document.querySelectorAll(".g-patch li").length;
document.getElementById("year").textContent = new Date().getFullYear();
applyLang();
