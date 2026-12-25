// Společné chování stránek: menu kapitol, navigace, obsah v postranním panelu, zvýraznění DAX, kopírování, záložky.
// Seznam kapitol je jen tady – rozcestník, menu i šipky předchozí/další se z něj generují,
// takže při přidání kapitoly stačí doplnit jeden řádek.

// Dva navazující kurzy na jednom webu. Kurz stránky se pozná podle toho, ve kterém seznamu je její soubor;
// menu, šipky i rozcestník pak pracují jen s kapitolami daného kurzu.
// ready: false = kapitola se teprve píše; v menu je zašedlá a odkaz na ni nevede
// practice: číslo cvičení, které kapitolu procvičuje – v levém panelu se z něj skládají odkazy oběma směry
const COURSES = [
  {
    code: 'GOC644', title: 'Jazyk DAX a tvorba datového modelu',
    chapters: [
      { n: 1,  file: 'kapitola_01_uvod.html',        title: 'Úvod do DAX',                  topics: 'Odkud DAX pochází · Kde se používá · Datové typy a převody · Text a datum · Operátory, logika a IN · IF a SWITCH · BLANK, chyby a DIVIDE', time: '75–90 min', practice: 2, ready: true },
      { n: 2,  file: 'kapitola_02_model.html',       title: 'Datový model',                 topics: 'Fakta a dimenze · Star schema · Nejednoznačnost · M:N · Režimy připojení', time: '60–75 min', practice: 1, ready: true },
      { n: 3,  file: 'kapitola_03_sloupce_miry.html', title: 'Počítané sloupce, míry a tabulky', topics: 'Sloupec vs míra · Agregace a rodina COUNT · Iterátory X · Počítané tabulky · Výpočty vizuálu · Správa měr', time: '60–75 min', practice: 2, ready: true },
      { n: 4,  file: 'kapitola_04_kontext.html',     title: 'Kontext a proměnné',           topics: 'Kontext filtru · Kontext řádku · Jak spolupracují · Proměnné VAR … RETURN', time: '45–60 min', practice: 3, ready: true },
      { n: 5,  file: 'kapitola_05_calculate.html',   title: 'CALCULATE a tabulkové funkce', topics: 'FILTER, ALL, VALUES · RELATED a LOOKUPVALUE · CALCULATE · Přechod kontextu · CROSSFILTER, TREATAS · Expandovaná tabulka', time: '105–120 min', practice: 3, ready: true },
      { n: 6,  file: 'kapitola_06_hierarchie.html',  title: 'Hierarchie a pořadí',          topics: 'ISFILTERED a ISCROSSFILTERED · Procenta z nadřazené úrovně · Rekurzivní hierarchie · PATH · Pořadí a RANKX', time: '60–75 min', practice: 4, ready: true },
      { n: 7,  file: 'kapitola_07_cas.html',         title: 'Time Intelligence',            topics: 'Datumová tabulka · YTD · Fiskální rok · SPLY a YoY · Průběžný součet · Stav ke konci období', time: '60–75 min', practice: 5, ready: true },
      { n: 8,  file: 'kapitola_08_optimalizace.html', title: 'Úvod do optimalizace',        topics: 'Analyzátor výkonu · Formula a Storage Engine · VertiPaq engine · Nástroje optimalizace · Tipy pro model a kód', time: '45–60 min', practice: 6, ready: true },
      { n: 9,  file: 'kapitola_09_zabezpeceni.html', title: 'Zabezpečení dat',              topics: 'Kdy RLS použít · Role · Statické a dynamické RLS · Mapovací tabulka · OLS · Testování a nasazení', time: '45–60 min', practice: 7, ready: true },
      { n: 10, file: 'kapitola_10_nastroje.html',    title: 'DAX v dalších nástrojích',     topics: 'Externí nástroje · Visual Studio · Power Pivot · Verzování modelu', time: '30–45 min', ready: true },
    ],
  },
  {
    code: 'GOC6441', title: 'Pokročilý DAX a optimalizace výkonu',
    chapters: [
      { n: 1, file: 'goc6441_01_opakovani.html', title: 'Opakování klíčových konceptů', topics: 'Relace a filtrování · Sloupec, míra, tabulka · Výpočty vizuálu · Kontext řádku a filtru · Časté chyby', time: '45–60 min', ready: true },
      { n: 2, file: 'goc6441_02_dynamicke.html', title: 'Dynamické reporty',            topics: 'SELECTEDVALUE a dynamické míry · Dynamické titulky a barvy · Calculation groups · Field parameters · Řízený časový posun · OLS · UDF a SVG', time: '90–105 min', ready: true },
      { n: 3, file: 'goc6441_03_dotazy.html',    title: 'DAX jako dotazovací jazyk',    topics: 'DAX Studio · Server Timings · DAX Query View · EVALUATE · SUMMARIZECOLUMNS · TOPN a GENERATE · DEFINE MEASURE · Z SQL do DAX · Stránkované sestavy', time: '90–105 min', ready: true },
      { n: 4, file: 'goc6441_04_vertipaq.html',  title: 'VertiPaq a velikost modelu',   topics: 'Sloupcové úložiště · Komprese · Storage a Formula Engine · Relace a prázdný řádek · Datové typy · VertiPaq Analyzer', time: '90–105 min', ready: true },
      { n: 5, file: 'goc6441_05_ladeni.html',    title: 'Ladění pomalých měr',          topics: 'Analyzátor výkonu · Server Timings · Úzké hrdlo SE a FE · IF v iterátoru · Filtrovat co nejdříve · Tipy pro model a kód · VAR', time: '75–90 min', ready: true },
      { n: 6, file: 'goc6441_06_rezimy.html',    title: 'Režimy připojení a výkon',     topics: 'Import · DirectQuery a jeho zrychlení · Direct Lake · Live connection · Složené modely a Dual · Hybridní tabulky · Kdy co zvolit', time: '75–90 min', ready: true },
      { n: 7, file: 'goc6441_07_workshop.html',  title: 'Workshop',                     topics: 'Calculation group · Parametry polí · Optimalizace míry · RLS a OLS', time: '105–120 min', ready: true },
    ],
  },
  {
    // Cvičení ke GOC644 nad AdventureWorks DW 2019; všechna stavějí na jednom souboru GOC644_cviceni.pbix
    code: 'Cvičení', label: 'GOC644 Cvičení', title: 'Praktická cvičení ke GOC644 nad AdventureWorks DW 2019', unit: 'Cvičení',
    chapters: [
      { n: 1, file: 'cviceni_01_model.html',      title: 'Datový model',          topics: 'Ke kapitole 2 · Import z SQL Serveru · Power Query · Relace · Datumová tabulka · Kontrola modelu · Bonus: M:N', time: '30–45 min', ready: true },
      { n: 2, file: 'cviceni_02_dax_zaklady.html', title: 'Základy DAX',          topics: 'Ke kapitolám 1 a 3 · Počítané sloupce · IF a SWITCH · Věk a kategorie · Základní míry · SUMX · Počítané tabulky', time: '45–60 min', ready: true },
      { n: 3, file: 'cviceni_03_calculate.html',  title: 'Kontext a CALCULATE',   topics: 'Ke kapitolám 4 a 5 · % z celku a z kategorie · KEEPFILTERS · USERELATIONSHIP · CROSSFILTER · Přechod kontextu · RELATEDTABLE a LOOKUPVALUE · OR a IN', time: '60–75 min', ready: true },
      { n: 4, file: 'cviceni_04_hierarchie.html', title: 'Hierarchie a pořadí',   topics: 'Ke kapitole 6 · Podíl na nadřazené úrovni · ISINSCOPE · Organizační struktura přes PATH · RANKX', time: '30–45 min', ready: true },
      { n: 5, file: 'cviceni_05_cas.html',        title: 'Time Intelligence',     topics: 'Ke kapitole 7 · YTD · Fiskální rok · Minulý rok a YoY · Pevné období · Klouzavý a průběžný součet · Stav skladu · Kalendář v DAX', time: '45–60 min', ready: true },
      { n: 6, file: 'cviceni_06_optimalizace.html', title: 'Optimalizace',        topics: 'Ke kapitole 8 · Analyzátor výkonu · DAX Studio · VertiPaq Analyzer', time: '30–45 min', ready: true },
      { n: 7, file: 'cviceni_07_zabezpeceni.html', title: 'Zabezpečení dat',      topics: 'Ke kapitole 9 · Statické RLS · Dynamické RLS přes mapovací tabulku · Testování rolí · Bonus: vedoucí a tým', time: '30–45 min', ready: true },
    ],
  },
];

// Zobrazovaný název kurzu; cvičení má vlastní, aby bylo vidět, ke kterému kurzu patří (code zůstává kvůli id v rozcestníku)
const courseLabel = (c) => c.label || c.code;

// Kurz aktuální stránky (rozcestník nepatří žádnému, bere se první kurz)
const CURRENT_FILE = location.pathname.split('/').pop();
const COURSE = COURSES.find((c) => c.chapters.some((ch) => ch.file === CURRENT_FILE)) || COURSES[0];
const CHAPTERS = COURSE.chapters;

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- Zvýraznění syntaxe DAX ----------
// Jednoduchý tokenizér stačí: kód v materiálech je krátký a nepotřebujeme plný parser.
const DAX_KEYWORDS = new Set(['VAR', 'RETURN', 'DEFINE', 'EVALUATE', 'MEASURE', 'COLUMN', 'TABLE', 'ORDER', 'BY', 'ASC', 'DESC', 'START', 'AT', 'IN', 'NOT', 'AND', 'OR']);
const DAX_TOKEN = new RegExp([
  // 1 komentář; blokový /* … */ může mít víc řádků, neuzavřený se bere až do konce kódu
  '(--[^\\n]*|//[^\\n]*|/\\*[\\s\\S]*?(?:\\*/|$))',
  '("(?:[^"]|"")*")',                                       // 2 text
  "((?:'(?:[^']|'')*'|[\\p{L}_][\\p{L}\\p{N}_]*)\\[[^\\]\\n]*\\])",   // 3 Tabulka[Sloupec]
  '(\\[[^\\]\\n]*\\])',                                     // 4 [Míra]
  "('(?:[^']|'')*')",                                       // 5 'Tabulka'
  '((?<![\\p{L}\\p{N}_])\\d+(?:\\.\\d+)?(?![\\p{L}\\p{N}_]))', // 6 číslo
  '([\\p{L}_][\\p{L}\\p{N}_.]*)',                         // 7 slovo (i s diakritikou)
].join('|'), 'gu');

function highlightDax(src) {
  let out = '', last = 0, m;
  DAX_TOKEN.lastIndex = 0;
  while ((m = DAX_TOKEN.exec(src))) {
    out += esc(src.slice(last, m.index));
    const [tok, cm, str, tcol, msr, qtbl, num, word] = m;
    if (cm) out += `<span class="t-cm">${esc(cm)}</span>`;
    else if (str) out += `<span class="t-str">${esc(str)}</span>`;
    else if (tcol) {
      const i = tcol.indexOf('[', tcol.startsWith("'") ? tcol.lastIndexOf("'") : 0);
      out += `<span class="t-tbl">${esc(tcol.slice(0, i))}</span><span class="t-col">${esc(tcol.slice(i))}</span>`;
    }
    else if (msr) out += `<span class="t-msr">${esc(msr)}</span>`;
    else if (qtbl) out += `<span class="t-tbl">${esc(qtbl)}</span>`;
    else if (num) out += `<span class="t-num">${num}</span>`;
    else if (word) {
      const isFn = /^\s*\(/.test(src.slice(m.index + word.length));
      if (DAX_KEYWORDS.has(word.toUpperCase()) && !isFn) out += `<span class="t-kw">${word}</span>`;
      else if (isFn) out += `<span class="t-fn">${word}</span>`;
      else out += esc(word);
    }
    last = m.index + tok.length;
  }
  return out + esc(src.slice(last));
}

// Bloky kódu: <div class="code-block" data-lang="DAX" data-title="…"><pre>kód</pre></div>
function initCode() {
  document.querySelectorAll('.code-block').forEach((block) => {
    const pre = block.querySelector('pre');
    const raw = pre.textContent.replace(/^\n/, '').replace(/\s+$/, '');
    const lang = block.dataset.lang || 'DAX';
    pre.innerHTML = lang === 'DAX' ? highlightDax(raw) : esc(raw);
    const header = document.createElement('div');
    header.className = 'code-header';
    const title = block.dataset.title ? `<span class="code-title">${esc(block.dataset.title)}</span>` : '';
    header.innerHTML = `<span class="code-lang">${esc(lang)}${title}</span><button class="copy-btn" type="button">Kopírovat</button>`;
    block.prepend(header);
    header.querySelector('.copy-btn').addEventListener('click', (e) => copyText(raw, e.currentTarget));
  });
}

function copyText(text, btn) {
  const done = () => {
    btn.innerHTML = `${icon('check')} Zkopírováno`;
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Kopírovat'; btn.classList.remove('copied'); }, 2000);
  };
  // Clipboard API nemusí být dostupné při otevření ze souboru – proto záložní cesta přes textarea
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text) && done());
  } else if (fallbackCopy(text)) done();
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok;
}

// ---------- Ikony ----------
// Ikony Lucide (lucide.dev, licence ISC) vložené přímo, aby stránky fungovaly offline a prošly CSP bez CDN.
// V HTML zůstávají emoji jako záložní znak; skript je při načtení nahradí jednotnými obrysovými ikonami.
const ICONS = {
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'key-round': '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
  'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
  'circle-x': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  'circle-minus': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
  'book-open': '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',
  'hand': '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'microscope': '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'menu': '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'pencil-line': '<path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  'chart-column': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  'server': '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
};
const icon = (name, cls = '') =>
  `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

// Emoji na začátku textu → ikona (a volitelná barevná třída)
const EMOJI_ICONS = {
  '⏱': ['clock'], '🔬': ['microscope'], '🎓': ['graduation-cap'], '📊': ['chart-column'], '⚙': ['server'],
  '🗄': ['database'], '🧮': ['calculator'], '✅': ['circle-check', 'ok'], '❌': ['circle-x', 'bad'],
  '➖': ['circle-minus', 'neutral'], '✔': ['check'], '☰': ['menu'], '🏠': ['house'], '➜': ['arrow-right'],
  '📖': ['book-open'], '👋': ['hand'], '🔑': ['key-round'], 'ℹ': ['info'], '⚠': ['triangle-alert'],
};
// Rámeček dostane ikonu podle svého typu; konkrétní emoji (📖, 👋) má přednost
const CALLOUT_ICONS = { key: 'key-round', info: 'info', warning: 'triangle-alert', success: 'circle-check' };

function replaceLeadingEmoji(el) {
  const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
  if (!node) return false;
  const text = node.textContent.replace(/^\s+/, '');
  const key = Object.keys(EMOJI_ICONS).find((k) => text.startsWith(k));
  if (!key) return false;
  const [name, cls] = EMOJI_ICONS[key];
  node.textContent = text.slice(key.length).replace(/^️/, '').replace(/^\s*/, el.matches('.section-num, .toc-num') ? '' : ' ');
  node.parentNode.insertBefore(document.createRange().createContextualFragment(icon(name, cls)), node);
  return true;
}

function initIcons() {
  document.querySelectorAll('.callout-icon').forEach((el) => {
    const raw = el.textContent.trim();
    const special = raw.startsWith('📖') ? 'book-open' : raw.startsWith('👋') ? 'hand' : null;
    const type = Object.keys(CALLOUT_ICONS).find((t) => el.parentElement.classList.contains(t));
    const name = special || CALLOUT_ICONS[type];
    if (name) el.innerHTML = icon(name);
  });
  document.querySelectorAll('.tab-btn, .compare-card h4, .hero-meta span, .tag, .section-num, .toc-num, .ch-meta, .chapter-link, #chapBtn, .top-nav .home')
    .forEach(replaceLeadingEmoji);
}

// ---------- Horní lišta, menu kapitol a spodní navigace ----------
function chapterHref(ch) { return ch.ready ? ch.file : '#'; }

function buildChapterMenu(current) {
  const links = CHAPTERS.map((ch) =>
    `<a class="chapter-link${ch.file === current ? ' current' : ''}${ch.ready ? '' : ' soon'}" href="${chapterHref(ch)}">${ch.n}. ${esc(ch.title)}</a>`).join('');
  // Odkaz na první hotovou kapitolu druhého kurzu
  const other = COURSES.filter((c) => c !== COURSE).map((c) => {
    const first = c.chapters.find((ch) => ch.ready);
    return first ? `<a class="chapter-link" href="${first.file}">➜ ${esc(courseLabel(c))}: ${esc(c.title)}</a>` : '';
  }).join('');
  const groupTitle = COURSE.unit ? COURSE.title : `${COURSE.code} — kapitoly`;
  return `<div class="chapter-group"><div class="chapter-group-title">${esc(groupTitle)}</div>${links}</div>
    <div class="chapter-group"><div class="chapter-group-title">Ostatní</div><a class="chapter-link" href="index.html">🏠 Rozcestník</a>${other}</div>`;
}

// Přepínač kurzů v horní liště; každý kurz vede na svou první hotovou kapitolu
function buildCourseTabs() {
  return COURSES.map((c) => {
    const first = c.chapters.find((ch) => ch.ready);
    if (!first) return '';
    const cur = c === COURSE;
    return `<a class="course-tab${cur ? ' current' : ''}" href="${first.file}"${cur ? ' aria-current="true"' : ''} title="${esc(c.title)}">${esc(courseLabel(c))}</a>`;
  }).join('');
}

// Odkazy mezi teorií a cvičením: z kapitoly GOC644 na její cvičení, ze cvičení zpět na kapitoly
function relatedLinks(ch) {
  if (COURSE === COURSES[0] && ch.practice) {
    const cv = COURSES[2].chapters.find((c) => c.n === ch.practice);
    return cv ? `<a class="nav-related" href="${cv.file}">${icon('pencil-line')}Cvičení ${cv.n}: ${esc(cv.title)}</a>` : '';
  }
  if (COURSE === COURSES[2]) {
    return COURSES[0].chapters.filter((c) => c.practice === ch.n)
      .map((c) => `<a class="nav-related" href="${c.file}">${icon('book-open')}Kapitola ${c.n}: ${esc(c.title)}</a>`).join('');
  }
  return '';
}

// Levý panel: všechny kapitoly kurzu, aktuální rozbalená na sekce (z nadpisů na stránce)
function buildSidebar(ch) {
  const sections = [...document.querySelectorAll('.section')].map((s) => {
    const num = s.querySelector('.section-num')?.textContent || '';
    const label = s.dataset.toc || s.querySelector('h2').textContent;
    return `<a href="#${s.id}" class="toc-item" data-section="${s.id}"><span class="toc-num">${num}</span>${esc(label)}</a>`;
  }).join('');
  const items = CHAPTERS.map((c) => {
    const cur = c === ch;
    const link = `<a class="nav-ch${cur ? ' current' : ''}${c.ready ? '' : ' soon'}" href="${cur ? '#' : chapterHref(c)}"${cur ? ' aria-current="page"' : ''}>` +
      `<span class="nav-ch-num">${c.n}</span><span class="nav-ch-title">${esc(c.title)}</span></a>`;
    return cur ? `${link}<div class="nav-sections">${sections}${relatedLinks(c)}</div>` : link;
  }).join('');
  return `<div class="sidebar-title">${esc(COURSE.unit ? COURSE.title : `${COURSE.code} · ${COURSE.title}`)}</div><nav class="nav-tree" aria-label="Kapitoly kurzu">${items}</nav>`;
}

function initChapterPage() {
  const current = CURRENT_FILE;
  const idx = CHAPTERS.findIndex((c) => c.file === current);
  if (idx < 0) return;
  const ch = CHAPTERS[idx];
  const prev = CHAPTERS.slice(0, idx).reverse().find((c) => c.ready);
  const next = CHAPTERS.slice(idx + 1).find((c) => c.ready);

  document.title = `${ch.n}. ${ch.title} — ${courseLabel(COURSE)}`;
  document.body.insertAdjacentHTML('afterbegin', `
    <div id="chapOverlay" class="chapter-menu-overlay"></div>
    <div id="chapMenu" class="chapter-menu">${buildChapterMenu(current)}</div>
    <nav class="top-nav">
      <div class="course-tabs">${buildCourseTabs()}</div>
      <div class="nav-links">
        <button id="chapBtn" type="button">☰ Kapitoly</button>
        <a href="index.html" class="home" title="Rozcestník">🏠</a>
        ${prev ? `<a class="prev" href="${prev.file}" title="${prev.n}. ${esc(prev.title)}">← Předchozí</a>` : ''}
        ${next ? `<a class="next" href="${next.file}" title="${next.n}. ${esc(next.title)}">Další →</a>` : ''}
      </div>
    </nav>
    <div class="progress-bar"><div class="progress-bar-fill" id="pfill"></div></div>`);

  const main = document.querySelector('.main');
  main.insertAdjacentHTML('beforeend', `
    <div class="footer-nav">
      ${prev ? `<a class="prev" href="${prev.file}"><small>← Předchozí</small>${prev.n}. ${esc(prev.title)}</a>` : ''}
      ${next ? `<a class="next" href="${next.file}"><small>Další →</small>${next.n}. ${esc(next.title)}</a>` : ''}
    </div>
    <div class="site-footer">${COURSE.unit ? '' : COURSE.code + ' · '}${COURSE.title} · Ing. Lucie Šperková, Ph.D.</div>`);

  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.innerHTML = buildSidebar(ch);
    // U dlouhého seznamu musí být aktuální kapitola vidět hned po otevření stránky
    const cur = sidebar.querySelector('.nav-ch.current');
    if (cur && cur.offsetTop + cur.offsetHeight > sidebar.clientHeight) sidebar.scrollTop = cur.offsetTop - 60;
  }
  initChapterMenu();
  initKeyboardNav(prev, next);
}

function initChapterMenu() {
  const btn = document.getElementById('chapBtn');
  const menu = document.getElementById('chapMenu');
  const overlay = document.getElementById('chapOverlay');
  if (!btn) return;
  const close = () => { menu.classList.remove('open'); overlay.classList.remove('open'); btn.innerHTML = `${icon('menu')} Kapitoly`; };
  const open = () => { menu.classList.add('open'); overlay.classList.add('open'); btn.innerHTML = `${icon('x')} Zavřít`; };
  btn.addEventListener('click', (e) => { e.stopPropagation(); menu.classList.contains('open') ? close() : open(); });
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

// ---------- Rozcestník ----------
function initIndex() {
  COURSES.forEach((course) => {
    const grid = document.getElementById(`chapterGrid-${course.code}`);
    if (!grid) return;
    grid.innerHTML = course.chapters.map((ch) => `
      <${ch.ready ? 'a' : 'div'} class="chapter-card${ch.ready ? '' : ' soon'}"${ch.ready ? ` href="${ch.file}"` : ''}>
        <span class="ch-num">${course.unit || 'Kapitola'} ${pad(ch.n)}</span>
        <span class="ch-title">${esc(ch.title)}</span>
        <span class="ch-topics">${esc(ch.topics)}</span>
        <span class="ch-meta">⏱ ${esc(ch.time)}</span>
      </${ch.ready ? 'a' : 'div'}>`).join('');
  });
}

// ---------- Interaktivní prvky obsahu ----------
// Prvek, který není <button>, se musí tvářit jako tlačítko i pro klávesnici a čtečku obrazovky:
// fokus tabulátorem, role a aktivace Enterem nebo mezerníkem.
function makeButtonLike(el, onActivate) {
  if (el.tagName !== 'BUTTON') {
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); // mezerník by jinak posunul stránku
        onActivate();
      }
    });
  }
  el.addEventListener('click', onActivate);
}

let uidCounter = 0;
const uid = (prefix) => `${prefix}-${++uidCounter}`;

function initTabs() {
  document.querySelectorAll('.tabs').forEach((tabs) => {
    const list = tabs.querySelector('.tab-list');
    const btns = [...tabs.querySelectorAll('.tab-btn')];
    const panels = [...tabs.querySelectorAll('.tab-panel')];
    list?.setAttribute('role', 'tablist');

    const select = (i, focus) => {
      btns.forEach((b, j) => {
        const on = j === i;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        // Do skupiny záložek se vstupuje tabulátorem jen jednou, mezi záložkami se přechází šipkami
        b.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, j) => p.classList.toggle('active', j === i));
      if (focus) btns[i].focus();
    };

    btns.forEach((btn, i) => {
      const panel = panels[i];
      btn.setAttribute('role', 'tab');
      if (panel) {
        btn.id = btn.id || uid('tab');
        panel.id = panel.id || uid('panel');
        btn.setAttribute('aria-controls', panel.id);
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', btn.id);
      }
      btn.addEventListener('click', () => select(i, false));
      btn.addEventListener('keydown', (e) => {
        const moves = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: btns.length - 1 };
        if (!(e.key in moves)) return;
        // preventDefault zároveň říká navigaci mezi kapitolami, že šipku už někdo zpracoval
        e.preventDefault();
        select((moves[e.key] + btns.length) % btns.length, true);
      });
    });
    if (btns.length) select(0, false);
  });
}

function initCollapsibles() {
  document.querySelectorAll('.collapsible-header').forEach((h) => {
    const box = h.closest('.collapsible');
    h.insertAdjacentHTML('beforeend', '<span class="chevron" aria-hidden="true">▼</span>');
    h.setAttribute('aria-expanded', String(box.classList.contains('open')));
    makeButtonLike(h, () => {
      box.classList.toggle('open');
      h.setAttribute('aria-expanded', String(box.classList.contains('open')));
    });
  });
}

function initHints() {
  document.querySelectorAll('.hint-toggle').forEach((t) => {
    const label = t.textContent;
    const c = t.nextElementSibling;
    t.setAttribute('aria-expanded', 'false');
    makeButtonLike(t, () => {
      c.classList.toggle('open');
      const open = c.classList.contains('open');
      t.setAttribute('aria-expanded', String(open));
      // „Zobrazit nápovědu“ → „Skrýt nápovědu“, „Zobrazit odpověď“ → „Skrýt odpověď“
      t.textContent = open ? label.replace(/^Zobrazit/, 'Skrýt') : label;
    });
  });
}

// Listování kapitolami šipkami ←/→. Neplatí při psaní do formulářových polí, s modifikátorem
// (Alt+← je v prohlížeči „zpět“) ani když šipku už zpracovaly záložky.
function initKeyboardNav(prev, next) {
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const t = e.target;
    if (t.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="tablist"]')) return;
    const target = e.key === 'ArrowLeft' ? prev : e.key === 'ArrowRight' ? next : null;
    if (target) location.href = target.file;
  });
}

// Levý panel se posouvá za aktuální sekcí, aby zvýraznění nezmizelo pod okrajem.
// Posouvá se jen panel (scrollTop), scrollIntoView by rušil plynulé posouvání stránky.
function followActive(item) {
  const bar = item?.closest('.sidebar');
  if (!bar) return;
  const top = item.offsetTop, bottom = top + item.offsetHeight;
  if (top < bar.scrollTop + 40) bar.scrollTop = top - 40;
  else if (bottom > bar.scrollTop + bar.clientHeight - 40) bar.scrollTop = bottom - bar.clientHeight + 40;
}

function initTOC() {
  const items = document.querySelectorAll('.toc-item[data-section]');
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      items.forEach((i) => i.classList.toggle('active', i.dataset.section === e.target.id));
      followActive(document.querySelector('.toc-item.active'));
    });
  }, { rootMargin: '-15% 0px -70% 0px' });
  document.querySelectorAll('.section').forEach((s) => obs.observe(s));
}

function initProgress() {
  const bar = document.getElementById('pfill');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  });
}

// Klik na obrázek ho zvětší přes celou obrazovku – screenshoty z Power BI jsou v textu často malé
function initFigures() {
  document.querySelectorAll('.figure img').forEach((img) => {
    makeButtonLike(img, () => openLightbox(img));
    img.setAttribute('aria-label', 'Zvětšit obrázek: ' + (img.alt || ''));
  });
}

function openLightbox(img) {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', img.alt || 'Obrázek');
  const big = document.createElement('img');
  big.src = img.src;
  big.alt = img.alt;
  box.appendChild(big);
  const close = () => { box.remove(); document.removeEventListener('keydown', onKey, true); img.focus(); };
  // Esc zavírá v capture fázi, aby se nespustila zároveň navigace šipkami mezi kapitolami
  const onKey = (e) => { if (e.key === 'Escape' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.stopPropagation(); e.preventDefault(); close(); } };
  box.addEventListener('click', close);
  document.addEventListener('keydown', onKey, true);
  document.body.appendChild(box);
}

document.addEventListener('DOMContentLoaded', () => {
  initChapterPage();
  initIndex();
  initCode();
  initTabs();
  initCollapsibles();
  initHints();
  initTOC();
  initProgress();
  initFigures();
  initIcons();
});
