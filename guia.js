// Guia da ilha: o português está no HTML; aqui fica o inglês.
// O idioma escolhido é o mesmo da primeira página (localStorage "lang").
const EN = {
  "g.nav.home": "Home", "g.nav.cls": "Survivors", "g.nav.items": "Items", "g.nav.fauna": "Wildlife", "g.nav.patch": "Updates",
  "c.med.4": "Comes back once with the defibrillator", "c.mat.3": "15% more damage with blades (knife and machete)", "c.bat.0": "Tracks people 40% faster, and whoever he follows only notices at the end",
  "g.back": "← Back to home",
  "g.title": "Island guide",
  "g.lead": "Everything that happens in a match, with the game's numbers. For those who want to know the island inside out before setting foot on it.",
  "g.toc.1": "The match", "g.toc.2": "Survivors", "g.toc.3": "Health, hunger and thirst", "g.toc.4": "Items", "g.toc.5": "Wildlife",
  "g.toc.6": "Noise and trails", "g.toc.7": "The fight", "g.toc.8": "Combos", "g.toc.9": "Updates",

  "p.title": "The match",
  "p.intro": "Sixteen people are dropped by boat on the island. Every round has a search and a trip. The last one alive wins.",
  "p.f1": "players per match", "p.f2": "of searching in each place", "p.f3": "to choose the next place", "p.f4": "health at the start",
  "p.1t": "The drop.", "p.1": "Everyone picks where to land on the map at the same time. Places with more items draw more people.",
  "p.2t": "The search.", "p.2": "Hold Search and the cards on the ground show up one by one. Every second you search makes noise. You can pick up, drop, reload, eat and heal, and everything costs time.",
  "p.3t": "The trap.", "p.3": "With a trap in your bag, hold Set trap until the bar fills. Whoever tracks you or searches loudly in your place falls into it: they lose health, bleed and you strike first. It lasts one round.",
  "p.4t": "The trip.", "p.4": "At the end of the search you choose where to go among the nearby places that haven't burned yet. When you leave, you sometimes leave clues behind.",
  "p.5t": "The fire.", "p.5": "Every 5 rounds a new part of the island burns, in 4 waves, until a single place is left. One round before, the smoke warns you. Anyone in a burning place has 4 seconds to get out before taking heavy damage. While 3 or more are alive, at least 2 places stay free of fire. When only 2 are left, the fire closes in until one place remains, and they meet.",

  "c.title": "Survivors",
  "c.intro": "Every survivor has an edge and a price. There is no best class: there is the one that fits the way you play.",
  "cls.medico": "Medic", "cls.soldado": "Soldier", "cls.atleta": "Runner", "cls.mateiro": "Woodsman", "cls.batedor": "Scout",
  "c.med.1": "Heals restore 50% more", "c.med.2": "Heals in 40% less time", "c.med.3": "Can tell if a blood trail is human or animal", "c.med.c": "10% less damage with weapons",
  "c.sol.1": "15% more damage with firearms", "c.sol.2": "Reloads in half the time", "c.sol.c": "Gets 30% thirstier",
  "c.atl.1": "8 extra seconds on every search", "c.atl.2": "Can run from a fight 1 turn earlier", "c.atl.3": "Takes 30% less damage from animals", "c.atl.c": "Gets 20% hungrier and thirstier",
  "c.mat.1": "Gets 25% less hungry and thirsty", "c.mat.c": "10% less damage with firearms",
  "c.bat.2": "Finds the clues first when searching", "c.bat.3": "Can tell if blood is human or animal", "c.bat.c": "Starts with 15 less health",

  "v.title": "Health, hunger and thirst",
  "v.hp": "Health", "v.hp.p": "Starts at 100. Bandages and medkits restore it. While bleeding you lose 5 health every round and every fight turn, until the bleeding stops.",
  "v.food": "Food", "v.food.p": "Starts at 100 and drops 9 per round, little by little, during the search. A can of food gives back 40.",
  "v.water": "Water", "v.water.p": "Starts at 100 and drops 12 per round, faster than food. A bottle gives back 40.",
  "v.r1t": "Below 30:", "v.r1": "the bar flashes, you get a warning and you deal 25% less damage in fights.",
  "v.r2t": "Empty bar:", "v.r2": "you lose 2 health every 4 seconds. With both food and water empty, twice that. There is time to find something, but you can't ignore it.",
  "v.r4t": "Nausea:", "v.r4": "raw meat and fish make you sick, which drains a little health for a few seconds but never kills. Cooked, they go much further and keep hunger away for longer.",
  "v.r5t": "No water nearby:", "v.r5": "with an empty can and a camp stove, you make your own water. Fill the can at a river, lake or the sea (3 s) and boil it on the stove (10 s, or 2 s with a lighter). It takes bag space, uses search time and the fire makes noise, but it guarantees water. Well water comes out clean. In places where it rains, a can left behind may fill up on its own, but that water must be boiled too.",
  "v.r3t": "Poison:", "v.r3": "a snake, spider or scorpion bite drains health for a while. The antidote stops it at once.",

  "i.title": "Items",
  "i.intro": "Everything you find on the island is a card. Your pocket has 4 slots; big items take 2. Weapons can show up damaged: 30% less damage.",
  "i.cat.bow": "Bow and arrows", "i.cat.camp": "Fire, water and fishing", "i.cat.gun": "Firearms", "i.cat.melee": "Melee and throwables", "i.cat.med": "Healing, food and water", "i.cat.gear": "Protection and bags", "i.cat.trophy": "Animal trophies",
  "t.dmg28": "28 damage", "t.dmg42": "42 damage", "t.dmg12": "12 damage", "t.dmg17": "17 damage", "t.dmg11": "11 damage", "t.dmg30": "30 damage",
  "t.mag3": "3 in the magazine", "t.mag2": "2 in the magazine", "t.red": "red ammo", "t.blue": "blue ammo", "t.size2": "2 slots",
  "t.b13": "1 to 3 rounds", "t.b12": "1 to 2 rounds", "t.minus4": "−4 damage", "t.use3": "3 uses", "t.use5": "5 uses", "t.once": "single use",
  "t.hp10": "+10 health", "t.hp40": "+40 health", "t.w40": "+40 water", "t.f40": "+40 food", "t.s3": "3 s", "t.s4": "4 s", "t.s6": "6 s",
  "t.vest": "−30% damage", "t.cap8": "8 slots", "t.cap12": "12 slots", "t.force": "force open: 3 s", "t.listen": "listen: 2 s",
  "t.dente": "+10% damage against people", "t.couro": "takes 10% less damage", "t.pele": "hunger 25% slower", "t.veneno": "3 poisoned hits",
  "t.dmg18": "18 damage", "t.dmg8": "8 damage", "t.s2": "2 s", "t.f15": "+15 food", "t.w15": "+15 water", "t.f20": "+20 food",
  "t.raw15": "raw: +15", "t.cook50": "cooked: +50", "t.raw10": "raw: +10", "t.cook33": "cooked: +33", "t.raw12": "raw: +12", "t.cook35": "cooked: +35",
  "t.cook10": "10 s", "t.lighter2": "2 s with a lighter", "t.fill3": "fill: 3 s", "t.arm5": "set: 5 s",
  "it.arco": "Bow", "it.arco.p": "Silent: it doesn't scare animals or give away where you are. Each shot uses an arrow from your bag, no reloading.",
  "it.flecha": "Arrows", "it.flecha.p": "The bow's ammo. They come in bundles.",
  "it.flechaVeneno": "Poison arrow", "it.flechaVeneno.p": "Rub pit viper venom on the arrows. The poison hits twice on whoever is struck.",
  "it.flechaFogo": "Fire arrow", "it.flechaFogo.p": "With the lighter, light a regular arrow. Whoever is struck burns for two turns.",
  "it.manga": "Mango", "it.manga.p": "Fights hunger and thirst at the same time. Comes from the forest.",
  "it.salgadinho": "Chips", "it.salgadinho.p": "Quick, but noisy to open and they make you thirsty.",
  "it.carne": "Meat", "it.carne.p": "Comes from slain animals. Raw it makes you sick; on the stove it becomes the food that lasts longest.",
  "it.carneJavali": "Boar meat", "it.carneJavali.p": "Easier to get, since the pack is big, but it fills you up less.",
  "it.peixe": "Fish", "it.peixe.p": "Freshwater fish bite more. Cooked sea fish gives +45 food, but the salt makes you thirsty.",
  "it.desfib": "Defibrillator", "it.desfib.p": "Only the Medic can use it: when he goes down, he comes back once with 30 health.",
  "it.fogareiro": "Camp stove", "it.fogareiro.p": "Cooks meat and fish and boils the water in the can. The sizzle and the smell make noise.",
  "it.isqueiro": "Lighter", "it.isqueiro.p": "Lights the stove at once and turns regular arrows into fire arrows.",
  "it.lata": "Empty can", "it.lata.p": "Fill it at a river, lake, the sea or the well. The can left by someone who ate canned food can also become a clue.",
  "it.lataAgua": "Can of water", "it.lataAgua.p": "River, lake, sea or rain water: boil it before drinking. Well water comes out clean. After drinking, you keep the can.",
  "it.kitpesca": "Fishing rod", "it.kitpesca.p": "Hold Fish where there is water. Each place has few fish, and they come back over time. Sometimes the line brings up an old can full of water.",
  "it.armadilha": "Trap", "it.armadilha.p": "Whoever tracks you or searches loudly in your place falls into it, bleeds and you strike first. It lasts one round.",
  "it.mapacaca": "Hunting map", "it.mapacaca.p": "Shows on the map where each animal lives.",
  "it.binoculo": "Binoculars", "it.binoculo.p": "In a fight, you see the other person's consumables.",
  "it.pistola": "Pistol", "it.pistola.p": "Causes bleeding. Takes a silencer.",
  "it.rifle": "Rifle", "it.rifle.p": "The strongest shot on the island. Causes bleeding, and the blast scares off even the jaguar.",
  "it.m9": "9mm ammo", "it.m9.p": "Red. Fits the pistol.",
  "it.m762": "7.62 ammo", "it.m762.p": "Blue. Fits the rifle.",
  "it.sil": "Silencer", "it.sil.p": "Fits the pistol. The shot makes no noise and doesn't scare animals away.",
  "it.faca": "Knife", "it.faca.p": "Causes bleeding and goes through the vest. Can be poisoned.",
  "it.facao": "Machete", "it.facao.p": "Causes bleeding and goes through the vest. Can be poisoned.",
  "it.taco": "Bat", "it.taco.p": "No bleeding, but it lasts longer than blades.",
  "it.granada": "Grenade", "it.granada.p": "Causes bleeding. Use it whenever you want during a fight.",
  "i.fists": "With no weapon at all, you still have your fists: 5 damage.",
  "it.bandagem": "Bandage", "it.bandagem.p": "Stops the bleeding.",
  "it.kit": "Medkit", "it.kit.p": "Stops the bleeding.",
  "it.antidoto": "Antidote", "it.antidoto.p": "Cures poison at once.",
  "it.agua": "Water", "it.agua.p": "Drink it during the search or between turns.",
  "it.comida": "Canned food", "it.comida.p": "The empty can stays on the ground and can become a clue.",
  "it.colete": "Vest", "it.colete.p": "Stops bullets and blows. Blades go through.",
  "it.mochilaM": "Medium bag", "it.mochilaG": "Large bag", "it.mochila.p": "Swaps your pocket for more room.",
  "it.caixa": "Locked box", "it.caixa.p": "Holds 1 or 2 items. Forcing it open is very loud.",
  "it.barulho": "Noise", "it.barulho.p": "Something moved nearby. It could be a stash of items, or it could be an animal.",
  "i.trophy": "Whoever kills a big animal can take a part of it. Each trophy gives a different kind of edge while it's in your bag.",
  "it.dente": "Jaguar fang", "it.dente.p": "The nerve of whoever brought down the island's boss.",
  "it.couro": "Caiman hide", "it.couro.p": "Stacks with the vest.",
  "it.pele": "Anaconda skin", "it.pele.p": "Cold blood: the snake goes weeks without eating. Thirst stays the same.",
  "it.veneno": "Pit viper venom", "it.veneno.p": "Rub it on the knife or machete: your next 3 hits poison the target.",

  "b.title": "Wildlife",
  "b.intro": "Animals don't come out of nowhere: they listen. With your noise at medium or high, the jungle may send someone. An unsilenced shot scares the animals out of the place for a round. Fishing with very loud noise, above 90%, can draw the caiman and the anaconda out of the water in the swamp, the lake and the waterfall. A slain animal leaves meat.",
  "b.onca": "Jaguar", "b.onca.w": "Forest, tree, lookout, base and house",
  "b.onca.p": "The island's boss. It comes in silence: when the jungle suddenly goes quiet, there is little time left to get out before the search ends. Causes bleeding. Drops the Jaguar fang.",
  "b.jacare": "Caiman", "b.jacare.w": "Swamp and shipwreck",
  "b.jacare.p": "Its thick hide stops 30% of bullet damage. Slow, it never runs from a fight. Its bite causes bleeding. Drops the Caiman hide.",
  "b.sucuri": "Anaconda", "b.sucuri.w": "Swamp and shipwreck",
  "b.sucuri.p": "The strongest strike among the animals. No bleeding, but it squeezes until something breaks. Never runs. Drops the Anaconda skin.",
  "b.jararaca": "Pit viper", "b.jararaca.w": "Buildings, jungle and closed places",
  "b.jararaca.p": "Low health, but its bite poisons. Whoever kills it can take its venom.",
  "b.queixada": "Wild boars", "b.queixada.w": "Forest, village, lighthouse, chapel and helipad",
  "b.queixada.p": "They come as a pack. Each charge hurts a little, but they can take a beating. Drops boar meat.",
  "b.armadeira": "Spider and scorpion", "b.armadeira.w": "Hidden among the stuff",
  "b.armadeira.p": "They don't fight: they bite the hand of whoever is searching. Damage right away and a short poison.",

  "r.title": "Noise, clues and trails",
  "r.noise": "Noise",
  "r.noise.p": "The noise bar goes up as you search, force boxes and shoot. At low, no one hears you. At medium, animals may come. At high, other players nearby too. Whoever comes after your noise takes a few seconds to arrive, and that is your time to decide: fight, set a trap or leave.",
  "r.clues": "Clues",
  "r.clues.p": "Whoever leaves a place sometimes leaves something behind: a footprint, a bullet casing, an empty can, an open box or the blood of someone who is hurt. The clue tells which way the person went and whether it is fresh. Clues fade after 2 rounds.",
  "r.track": "Tracking",
  "r.track.p": "With the clue in your bag, hold Track anywhere. It takes about 6 seconds and burns search time twice as fast. If whoever left the trail is there, you find them and strike first. If they set a trap, you fall into it and they strike first. If not, the game tells you nobody is around. Each clue is good for 3 tries, and its arrow shows where the person went.",
  "r.hunt": "Hunting animals",
  "r.hunt.p": "The jaguar, the anaconda and the caiman roam their own area. When they move, they sometimes leave a trail. Follow it and you arrive unseen and land the first hit. But the animal may be gone already: often you need to follow 2 or 3 trails. Once killed, the animal is gone for 2 rounds and the whole island hears about it.",
  "r.c1": "Footprint", "r.c2": "Blood trail", "r.c3": "Jaguar track", "r.c4": "Anaconda trail", "r.c5": "Caiman trail",

  "l.title": "The fight",
  "l.1t": "Turns.", "l.1": "Each side acts on its turn. You choose the weapon and, between turns, you can heal, eat or reload if there is time.",
  "l.2t": "Who goes first.", "l.2": "An ambush, or finding someone through their trail, gives you the first hit, with 50% more damage.",
  "l.3t": "Running.", "l.3": "From the third turn on you can run to a nearby place. Whoever runs leaves a blood trail behind.",
  "l.4t": "Bleeding.", "l.4": "Bullets, blades, grenades and some bites cause bleeding: 5 health per turn until a bandage or medkit stops it.",
  "l.5t": "What's left.", "l.5": "Whoever you take down drops everything, and you have some time to take what you want before moving on. Whoever falls away from you leaves a dropped backpack with part of what they carried.",

  "k.title": "Combos",
  "k.intro": "A survivor's weakness can be covered by an item, and their strength can be pushed further. Finding the best combinations is part of the game.",
  "k.ex": "<b>One example:</b> the Soldier already wins gunfights. With the Caiman hide and the vest, he can also take a lot more punishment and becomes a wall. The price is still there: he gets thirstier, so water becomes a priority.",
  "k.more": "That's just one. The island leaves the rest for you to find.",

  "u.title": "Patch notes",
  "u.more": "Every update, from the first version to today, is on its own page.", "u.btn": "See all updates",
  "u.1.title": "The island is alive", "u.1.date": "December 10, 2026",
  "u.1.h1": "Wildlife", "u.1.h2": "Trophies", "u.1.h3": "Hunger and thirst", "u.1.h4": "Match",
  "u.1.a": "The jaguar, the anaconda and the caiman now roam their area and sometimes leave trails. You can hunt them by following the trails.",
  "u.1.b": "A killed animal is gone for 2 rounds, and the whole island hears about it.",
  "u.1.c": "With low noise, animals no longer come after you.",
  "u.1.d": "New: Caiman hide, take 10% less damage. Replaces the Caiman tooth.",
  "u.1.e": "Anaconda skin: trades the 5% damage for hunger 25% slower.",
  "u.1.f": "The bars drop little by little during the search, instead of all at once at the end of the round.",
  "u.1.g": "An empty bar takes 2 health every 4 seconds, with a warning on screen.",
  "u.1.h": "Below 30, the bar flashes and you get a warning.",
  "u.1.i": "Soldier: the weakness is now thirst only (30% more), no longer hunger.",
  "u.1.j": "With 3 or more alive, the fire stops at 2 places. When 2 are left, it closes in to 1 place, so the match always has an end.",
  "u.1.k": "Online: if whoever keeps the island's clock drops, another player takes over and the match goes on.",
  "u.1.l": "New on-screen menu button, for players on mobile.",
  "u.1.m": "New art for the antidote, the anaconda skin, the caiman hide and the animal trails.",

  "foot.made": "Made in Brazil.",
};

const PT = {};
document.querySelectorAll("[data-i18n]").forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
let lang = localStorage.getItem("lang") || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");

function applyLang() {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.title = lang === "en" ? "Island guide | Burnt Island" : "Guia da ilha | Burnt Island";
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

document.getElementById("year").textContent = new Date().getFullYear();
applyLang();
