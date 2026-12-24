// Atlas komunikace: sbalitelné oddíly a ukázka „jedna věta, tři vztahy“.
import { collapsible, setAllFolded } from "./ui.js?v=20261224";
import { renderSkills } from "./skills.js?v=20261224";

renderSkills(document.getElementById("skills-menu"), document.body.dataset.skill || null);

const sections = [...document.querySelectorAll("section[data-fold]")];
sections.forEach((sec) => collapsible(sec, sec.dataset.fold));

const foldAll = document.getElementById("fold-all");
const syncFoldAll = () => {
  const allFolded = sections.every((s) => s.classList.contains("folded"));
  foldAll.textContent = allFolded ? "Rozbalit vše" : "Sbalit vše";
};
foldAll.addEventListener("click", () => {
  const fold = !sections.every((s) => s.classList.contains("folded"));
  setAllFolded(sections.map((s) => s.dataset.fold), fold);
  sections.forEach((s) => {
    s.classList.toggle("folded", fold);
    s.querySelector(".fold")?.setAttribute("aria-expanded", String(!fold));
  });
  syncFoldAll();
});
document.querySelectorAll(".fold").forEach((b) => b.addEventListener("click", syncFoldAll));
syncFoldAll();

// Skok na oddíl ho zároveň rozbalí.
document.querySelectorAll(".jump a").forEach((a) => a.addEventListener("click", () => {
  const sec = document.querySelector(a.getAttribute("href"));
  if (sec?.classList.contains("folded")) sec.querySelector(".fold")?.click();
}));

const TONES = [
  { how: "Klidný hlas, nikam se nedívá, jen konstatuje.", meaning: "„Jen říkám, jak to je. Nikoho neobviňuju.“" },
  { how: "Povzdech, zvýšený hlas, pohled na sourozence.", meaning: "„Zase jsi to nechal na mně. Nemůžu se na tebe spolehnout.“" },
  { how: "Úsměv, přehnaně dramatický tón.", meaning: "„Jsme v tom spolu a beru to s nadhledem.“" },
];
const buttons = [...document.querySelectorAll(".tone[data-tone]")];
if (buttons.length) {
const how = document.getElementById("tone-how");
const meaning = document.getElementById("tone-meaning");
function setTone(i) {
  buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
  how.textContent = TONES[i].how;
  meaning.textContent = TONES[i].meaning;
  document.querySelector(".demo").dataset.tone = i;
}
buttons.forEach((b) => b.addEventListener("click", () => setTone(Number(b.dataset.tone))));
setTone(0);
}

// Johariho okno: tlačítka zvětšují otevřenou oblast.
const johari = document.querySelector(".johari");
document.querySelectorAll("[data-jo]").forEach((b) => b.addEventListener("click", () => {
  const on = b.getAttribute("aria-pressed") !== "true";
  b.setAttribute("aria-pressed", String(on));
  johari?.classList.toggle("jo-" + b.dataset.jo, on);
}));

// ── Asertivita ─────────────────────────────────────────────

// Jedna situace, čtyři odpovědi.
const STYLES = [
  { name: "Pasivní (submisivní)", c: "#0078BF",
    say: "„No… ten film mě moc neláká, ale jestli chceš, tak jo.“",
    def: "Člověk se nezastane sám sebe a neřekne, co chce.",
    inner: "„Důležité je, co chceš ty, já důležitý/á nejsem.“",
    result: "Vztahy krátkodobě neohrozí, ale nedosáhne svého a dlouhodobě ztrácí sebeúctu." },
  { name: "Agresivní", c: "#FF48B0",
    say: "„Ty chceš fakt na tohle? Je ti pět?“",
    def: "Člověk řekne, co chce, způsobem, který druhého nerespektuje nebo ho ohrožuje.",
    inner: "„Tohle chci já. Co chceš ty, mě nezajímá.“",
    result: "Často dosáhne svého, ale ničí vztahy a vyvolá protiútok." },
  { name: "Manipulativní", c: "#765BA7",
    say: "„Tak tam běž s někým jiným. Já stejně budu zase celý večer sám doma…“",
    def: "Člověk neřekne otevřeně, co chce, nebo tlačí na city druhého a vyvolává v něm vinu, strach nebo soucit. Je to skrytá agrese, nebo skrytá pasivita.",
    inner: "„Hádej, co chci, a ciť se provinile.“",
    result: "Druhý musí věštit, co vlastně chce, a odchází s pocitem viny, strachu nebo lítosti." },
  { name: "Asertivní", c: "#00A95C",
    say: "„Tenhle film mě neláká. Nechceš radši na něco jiného?“",
    def: "Člověk řekne, co chce a potřebuje, s respektem a s ohledem na to, co chce druhý.",
    inner: "„Respektuji sebe i tebe.“",
    result: "Druhý ví, na čem je, a může se svobodně rozhodnout. Riskuje ale, že ho odmítne." },
];
const styleBtns = [...document.querySelectorAll(".tone[data-style]")];
if (styleBtns.length) {
  const out = (id) => document.getElementById(id);
  const box = document.querySelector(".style-readout");
  const setStyle = (i) => {
    const s = STYLES[i];
    styleBtns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    box.style.setProperty("--c", s.c);
    out("style-say").textContent = s.say;
    out("style-name").textContent = s.name;
    out("style-def").textContent = s.def;
    out("style-inner").textContent = s.inner;
    out("style-result").textContent = s.result;
  };
  styleBtns.forEach((b) => b.addEventListener("click", () => setStyle(Number(b.dataset.style))));
  setStyle(0);
}

// Práva a pověry: odkrývání pověr.
const myths = [...document.querySelectorAll(".myth")];
if (myths.length) {
  const allBtn = document.getElementById("rights-all");
  const sync = () => {
    const all = myths.every((m) => m.getAttribute("aria-expanded") === "true");
    allBtn.textContent = all ? "Skrýt všechny pověry" : "Ukázat všechny pověry";
  };
  myths.forEach((m) => m.addEventListener("click", () => {
    m.setAttribute("aria-expanded", String(m.getAttribute("aria-expanded") !== "true"));
    sync();
  }));
  allBtn.addEventListener("click", () => {
    const show = !myths.every((m) => m.getAttribute("aria-expanded") === "true");
    myths.forEach((m) => m.setAttribute("aria-expanded", String(show)));
    sync();
  });
}

// Jaká je to kritika? (0 reálná konkrétní, 1 reálná nekonkrétní, 2 manipulativní)
const CRITS = [
  ["„Domluvili jsme se na půl pátou a ty jsi přišla v pět.“", 0, "„To je pravda, přišla jsem pozdě. Příště ti napíšu, jakmile budu vědět, že to nestihnu.“"],
  ["„Poslední dobou se s tebou nějak divně spolupracuje.“", 1, "„Rád/a bych to pochopil/a. Co konkrétně myslíš?“"],
  ["„To je typický, ty nikdy nic nedotáhneš do konce.“", 2, "„Připouštím, že to tak může vypadat. Čeho konkrétně se to týká?“"],
  ["„Dohodli jsme se, že na plakát napíšeš zdroje, a nejsou tam.“", 0, "„Jo, zapomněl/a jsem na ně. Doplním je o přestávce.“"],
  ["„S tím referátem nejsem úplně spokojená.“ (učitelka)", 1, "„Co konkrétně byste tam potřebovala jinak?“"],
  ["„Ty jsi teda kamarádka…“", 2, "„Asi jsem občas horší kamarádka, než bych chtěla. Co se stalo?“"],
  ["„Slíbil jsi, že mi v neděli pošleš poznámky, a nic nepřišlo.“", 0, "„Máš pravdu, neposlal jsem je. Pošlu je dnes do osmi, bude to stačit?“"],
  ["„Ta tvoje prezentace mě moc nebavila.“", 1, "„To mě mrzí. Co konkrétně tě nebavilo?“"],
  ["„Ty jsi fakt sobec.“", 2, "„Jsou chvíle, kdy myslím hlavně na sebe. Kdy konkrétně ti to vadilo?“"],
];
const TYPES = ["reálná konkrétní", "reálná nekonkrétní", "manipulativní"];
const TECH = ["negativní aserce (přiznám chybu a navrhnu nápravu)", "negativní dotazování (zeptám se, co konkrétně vadí)", "technika otevřených dveří (souhlasím s tím, na čem může být kus pravdy) a dotaz"];
const trainer = document.getElementById("crit-trainer");
if (trainer) {
  const critBtns = [...trainer.querySelectorAll("[data-crit]")];
  const $ = (id) => document.getElementById(id);
  let i = 0;
  const show = () => {
    const [text] = CRITS[i];
    $("ct-count").textContent = `${i + 1} / ${CRITS.length}.`;
    $("ct-text").textContent = text;
    $("ct-result").hidden = true;
    critBtns.forEach((b) => { b.setAttribute("aria-pressed", "false"); b.classList.remove("is-right", "is-wrong"); });
  };
  critBtns.forEach((b) => b.addEventListener("click", () => {
    const pick = Number(b.dataset.crit);
    const [, type, reply] = CRITS[i];
    critBtns.forEach((x) => { x.setAttribute("aria-pressed", String(x === b)); x.classList.remove("is-right", "is-wrong"); });
    b.classList.add(pick === type ? "is-right" : "is-wrong");
    critBtns[type].classList.add("is-right");
    $("ct-verdict").textContent = (pick === type ? "Správně, je to " : "Spíš ne, je to ") + TYPES[type] + ". Pomůže " + TECH[type] + ".";
    $("ct-reply").textContent = reply;
    $("ct-result").hidden = false;
  }));
  $("ct-next").addEventListener("click", () => { i = (i + 1) % CRITS.length; show(); });
  show();
}

// Test asertivity (DeVito): nic se neukládá.
const test = document.getElementById("selftest");
if (test) {
  test.querySelectorAll(".st-item").forEach((fs, q) => {
    const opts = fs.querySelector(".st-opts");
    for (let v = 1; v <= 5; v++) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      Object.assign(input, { type: "radio", name: "st" + q, value: v });
      const span = document.createElement("span");
      span.textContent = v;
      label.append(input, span);
      opts.append(label);
    }
  });
  const sumEl = document.getElementById("st-sum");
  const textEl = document.getElementById("st-text");
  test.addEventListener("change", () => {
    const picked = [...test.querySelectorAll("input:checked")].map((x) => Number(x.value));
    const sum = picked.reduce((a, b) => a + b, 0);
    sumEl.textContent = picked.length ? sum : "–";
    if (picked.length < 5) { textEl.textContent = `Zbývá vyplnit ${5 - picked.length} z 5.`; return; }
    textEl.textContent = sum >= 20 ? "Kolem 20 bodů a víc znamená vysokou asertivitu."
      : sum <= 10 ? "Kolem 10 bodů a méně znamená nízkou asertivitu."
      : "Jsi někde uprostřed. V některých situacích se ozveš, v jiných spíš ustoupíš.";
  });
  test.addEventListener("submit", (e) => e.preventDefault());
}

// Ukázkové já-výroky: odkrytí po kliknutí.
document.querySelectorAll(".sample").forEach((b) => b.addEventListener("click", () => {
  b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true"));
}));
