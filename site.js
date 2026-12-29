{
const $ = id => document.getElementById(id);
const LT = {
  nOps: "Veikėjai", nAr: "Arenos", nMo: "Režimai", nWe: "Ginklai", nOu: "Aprangos", dl: "Atsisiųsti", dlg: "Atsisiųsti žaidimą", watch: "Žiūrėti filmą",
  say: "Devyni branduoliai saugojo nuo tamsos. Liko vienas.",
  what: "Trečiojo asmens arenų šaudyklė „Windows“ kompiuteriams. Pasirink veikėją, areną ir kovok dėl paskutinės šviesos su draugais arba botais. Nemokama KORVEX-9 paskyra saugo tavo progresą ir draugų sąrašą.",
  fH: "Paimk paskutinę šviesą", fP: "Mėnulyje stovėjo devyni kupolai, ir kiekviename degė branduolys. Aštuoni jau užgeso. Visi, kas dar pakelia ginklą, eina prie devintojo.",
  oP: "Septyniolika kovotojų, visi juda vienodai laisvai: bėga, laipioja, peršoka kliūtis ir po ilgo kritimo daro kūlverstį. Šioje versijoje atrakinti visi.",
  aP: "Visi vaizdai nufotografuoti pačiame žaidime. Didesnėse arenose portalai sienose akimirksniu perkelia į kitą pusę.",
  mP: "Aštuonios taisyklių rūšys, ir kiekviena veikia visose arenose. Pakviesk draugus į savo kambarį arba spausk QUICK MATCH: kiti turi minutę prisijungti, tada laisvas vietas užima botai. Bendrauk raštu arba balsu.",
  pH: "Kovoje", kH: "Valdymas",
  wP: "Trys vietos ginklams, viena iš jų – pistoletui. Kiekvienas ginklas turi savo garsą, skaičius ir charakterį, o pistoletų atsarginiai šoviniai nesibaigia.",
  uP: "Siūbuojantys paltai, kabantys diržai, kardai prie juosmens. Aprangos perkamos pagrindiniame meniu už kreditus, uždirbtus rungtynėse.",
  sH: "1 sezonas: Ninth Blade", sP: "Žaisk bet kurį režimą, ir kovos leidimas juda į priekį. Kas savaitę atsidaro nauja operacija su savo taisyklėmis ir titulu už jos įveikimą.",
  s1: "kovos leidimo pakopų", s2: "dienos užduotys", s3: "savaitės užduotys", s4: "mėnesio užduotys",
  gH: "Atsisiųsk žaidimą",
  f1: "KORVEX-9 sukurtas su „Unreal Engine“, remiantis „Epic“ pavyzdiniu žaidimu „Lyra“. „Unreal“ yra „Epic Games, Inc.“ prekės ženklas arba registruotasis prekės ženklas Jungtinėse Amerikos Valstijose ir kitur."
};
const EN = {}; document.querySelectorAll("[data-t]").forEach(e => EN[e.dataset.t] = e.textContent);
const FACTS = [
  [["Climb out of anything", "Išlipsi iš bet kur"], ["Ledges, walls and pits are part of the route. Space takes you over them.", "Kraštai, sienos ir duobės – tik maršruto dalis. Tarpo klavišas perkelia per juos."]],
  [["Health and armor", "Gyvybės ir šarvai"], ["Two bars, two ways to lose. Armor soaks up the hit first.", "Dvi juostos, dvi galimybės pralaimėti. Pirmus smūgius sugeria šarvai."]],
  [["Take their ammo", "Pasiimk jų šovinius"], ["Everyone you eliminate drops an ammo box.", "Kiekvienas nukautas priešas palieka šovinių dėžę."]],
];
const KEYS = [["W A S D", "Move", "Judėti"], ["Space", "Jump, climb", "Šokti, lipti"], ["Shift", "Sprint or dash", "Bėgti, spurtuoti"], ["Ctrl", "Slide", "Slysti"], ["C", "Crouch", "Tupėti"], ["LMB", "Fire", "Šauti"], ["RMB", "Aim", "Taikytis"], ["R", "Reload", "Užtaisyti"], ["1 2 3", "Weapons", "Ginklai"], ["Q", "Grenade", "Granata"], ["F", "Melee", "Smūgis"], ["E", "Pick up", "Paimti"], ["Tab", "Scoreboard", "Rezultatai"]];
const CLASSES = [["", "All", "Visi"], ["r", "Rifles", "Šautuvai"], ["s", "SMGs", "SMG"], ["g", "Shotguns", "Šratiniai"], ["p", "Pistols", "Pistoletai"]];
let lang = "en", op = 0, cls = "";
const t = (en, lt) => lang === "lt" ? lt : en, p = a => a[lang === "lt" ? 1 : 0];
const num = n => lang === "lt" ? String(n).replace(".", ",") : String(n);

function showOp() {
  const [id, name, role, text, wear] = OPS[op];
  $("opimg").src = `img/op/${id}.webp`; $("opimg").alt = name; $("ghost").textContent = name.split(" ").pop();
  $("oprole").textContent = p(role); $("opname").textContent = name; $("opdesc").textContent = p(text);
  $("opwear").textContent = wear ? t("Shown in the outfit ", "Vilki aprangą ") + wear[0] : "";
  [...$("oprail").children].forEach((b, i) => b.setAttribute("aria-pressed", i === op));
}
function setOp(i) { op = (i + OPS.length) % OPS.length; showOp(); const b = $("oprail").children[op], r = $("oprail"); r.scrollTo({ left: b.offsetLeft - r.offsetLeft - r.clientWidth / 2 + 33, behavior: "smooth" }); }

function showGuns() {
  const top = { d: 75, r: 60 / .07, m: 50 };
  $("tabs").innerHTML = CLASSES.map(([k, en, lt]) => `<button data-k="${k}" aria-pressed="${k === cls}">${t(en, lt)}</button>`).join("");
  $("guns").innerHTML = GUNS.filter(g => !cls || g[2] === cls).map(([id, name, , kind, text, d, n, s, m, r]) => {
    const rpm = Math.round(60 / s), all = d * n, bar = (l, w, v) => `<span>${l}</span><i style="--w:${Math.max(4, Math.min(100, Math.round(w * 100)))}%"></i><b>${v}</b>`;
    return `<article class="gun"><img src="img/gun/${id}.webp" alt="" loading="lazy"><h3>${name}</h3><div class="role">${p(kind)}</div><p>${p(text)}</p><div class="st">${
      bar(t("Damage", "Žala"), all / 150, n > 1 ? `${n}×${d}` : num(d))}${bar(t("Shots/min", "Šūviai/min."), rpm / top.r, rpm)}${bar(t("Magazine", "Dėtuvė"), m / top.m, m)}${bar(t("Reload", "Užtaisymas"), r / 3.2, num(r) + " s")}</div></article>`;
  }).join("");
}

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = (lang === "lt" ? LT : EN)[e.dataset.t]);
  $("en").setAttribute("aria-pressed", lang === "en"); $("lt").setAttribute("aria-pressed", lang === "lt");
  showOp(); showGuns();
  $("maps").innerHTML = ARENAS.map(([name, text, pics]) => `<article class="map"><div class="pics"><div class="strip" tabindex="0" aria-label="${name}">${pics.map((f, i) => `<img src="img/map/${f}.webp" alt="${name}, ${i + 1}/${pics.length}" loading="lazy">`).join("")}</div><div class="step"><button data-d="-1" aria-label="${t("Previous picture", "Ankstesnis vaizdas")}">◀</button><button data-d="1" aria-label="${t("Next picture", "Kitas vaizdas")}">▶</button></div></div><h3>${name}</h3><p>${p(text)}</p></article>`).join("");
  $("rules").innerHTML = MODES.map(([name, big, text]) => `<div><b>${p(big)}</b><h3>${name}</h3><p>${p(text)}</p></div>`).join("");
  $("facts").innerHTML = FACTS.map(([a, b]) => `<div><h3>${p(a)}</h3><p>${p(b)}</p></div>`).join("");
  $("keys").innerHTML = KEYS.map(([k, en, lt]) => `<li><kbd>${k}</kbd>${t(en, lt)}</li>`).join("");
  $("fits").innerHTML = FITS.map(([id, name, text]) => `<article class="fit"><img src="img/fit/${id}.webp" alt="${name}" loading="lazy"><h3>${name}</h3><p>${p(text)}</p></article>`).join("");
  const num = x => lang === "lt" ? x.replace(".", ",") : x, size = num(SETUP.size), game = num(SETUP.game), d = $("dl");
  d.classList.toggle("off", !DOWNLOAD_URL);
  if (DOWNLOAD_URL) { d.href = DOWNLOAD_URL; d.target = "_blank"; d.rel = "noopener"; d.textContent = t(`Download setup, ${size}`, `Atsisiųsti, ${size}`); $("note").textContent = t(`A small file. It fetches the newest version of the game, ${game}.`, `Mažas failas. Jis pats atsiunčia naujausią žaidimo versiją, ${game}.`); }
  else { d.removeAttribute("href"); d.setAttribute("aria-disabled", "true"); d.textContent = t("Coming very soon", "Jau labai greitai"); $("note").textContent = t("The setup file is ready. Its download link will appear here.", "Diegimo failas paruoštas. Atsisiuntimo nuoroda atsiras čia."); }
  $("steps").innerHTML = [
    ["Download the setup file and open it.", "Atsisiųsk diegimo failą ir jį atidaryk."],
    ["Windows may say “Windows protected your PC”, because the file is not signed. Choose More info, then Run anyway.", "„Windows“ gali parodyti „Windows protected your PC“, nes failas nepasirašytas. Spausk „More info“, tada „Run anyway“."],
    ["Pick the folder and press Install. How long it takes depends on your internet; if the connection breaks, it goes on from where it stopped.", "Pasirink aplanką ir spausk „Įdiegti“. Trukmė priklauso nuo tavo interneto; nutrūkus ryšiui, siuntimas tęsis nuo tos pačios vietos."],
    ["Start KORVEX-9 from the desktop and press Play. When a new version is out, an Update button appears there: it downloads only what changed.", "Paleisk KORVEX-9 iš darbalaukio ir spausk „Žaisti“. Kai išeis nauja versija, ten atsiras mygtukas „Atnaujinti“: jis atsiunčia tik tai, kas pasikeitė."]].map(x => `<li>${p(x)}</li>`).join("");
  $("spec").innerHTML = [
    [t("File", "Failas"), `${SETUP.file}, ${size}`], [t("Game", "Žaidimas"), t(`${game} to download, always the newest version`, `atsisiunčiama ${game}, visada naujausia versija`)], [t("System", "Sistema"), t("Windows 10 or 11, 64-bit, DirectX 12 graphics card", "Windows 10 arba 11, 64 bitų, DirectX 12 vaizdo plokštė")],
    [t("Free space", "Laisva vieta"), t("4.5 GB after the install", "4,5 GB po įdiegimo")], [t("Tested on", "Išbandyta su"), "Core i7-10750H, RTX 3060 Laptop, 16 GB RAM"],
    [t("Language", "Kalba"), t("Game in English, setup and launcher in English and Lithuanian", "Žaidimas anglų kalba, diegimas ir paleidimo langas – lietuvių ir anglų")],
    [t("To remove it", "Pašalinimas"), t("Windows Settings, Apps, <nobr>KORVEX-9</nobr>", "„Windows“ nustatymai, Programos, <nobr>KORVEX-9</nobr>")],
    [t("All files", "Visi failai"), `<a href="${SETUP.all}" target="_blank" rel="noopener">github.com/sassasas/korvex-9</a>`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
}

const still = matchMedia("(prefers-reduced-motion:reduce)").matches, slide = (el, n) => el.scrollBy({ left: n, behavior: still ? "auto" : "smooth" });
$("oprail").innerHTML = OPS.map(([id, name], i) => `<button data-i="${i}" aria-label="${name}"><img src="img/op/${id}-t.webp" alt=""></button>`).join("");
$("oprail").onclick = e => { const b = e.target.closest("button"); if (b) { op = +b.dataset.i; showOp(); } };
$("opprev").onclick = () => setOp(op - 1); $("opnext").onclick = () => setOp(op + 1);
$("tabs").onclick = e => { const b = e.target.closest("button"); if (b) { cls = b.dataset.k; showGuns(); } };
$("maps").onclick = e => { const b = e.target.closest("button"); if (!b) return; const s = b.closest(".pics").querySelector(".strip"), n = s.children.length, w = s.clientWidth, at = Math.round(s.scrollLeft / w); s.scrollTo({ left: ((at + +b.dataset.d + n) % n) * w, behavior: still ? "auto" : "smooth" }); };
$("maps").onkeydown = e => { if (e.target.className === "strip" && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); slide(e.target, (e.key === "ArrowLeft" ? -1 : 1) * e.target.clientWidth); } };
$("fprev").onclick = () => slide($("fits"), -$("fits").clientWidth * .8); $("fnext").onclick = () => slide($("fits"), $("fits").clientWidth * .8);
$("tofilm").onclick = () => $("movie").play().catch(() => {});
$("movie").onplay = () => $("loop").pause();
const seen = new IntersectionObserver(([e]) => { const v = $("loop"); if (e.isIntersecting && !still) v.play().catch(() => {}); else v.pause(); }); seen.observe($("loop"));
const pick = l => { lang = l; try { localStorage.setItem("korvex-lang", l); } catch {} render(); };
$("en").onclick = () => pick("en"); $("lt").onclick = () => pick("lt");
let saved = null; try { saved = localStorage.getItem("korvex-lang"); } catch {}
lang = saved === "lt" || saved === "en" ? saved : (navigator.language || "").toLowerCase().startsWith("lt") ? "lt" : "en";
render();
}
