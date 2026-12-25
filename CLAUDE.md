# Školení DAX (GOC644, GOC6441)

Statický web se studijními materiály ke dvěma kurzům DAX a cvičením. Čisté HTML, CSS a JavaScript: žádný build, závislosti ani testy.

## Publikace

- Web běží na GitHub Pages z větve `main`, složka `docs/`: https://luciesperkova.github.io/skoleni-dax/
- **Merge do `main` = okamžité zveřejnění.** Proto vždy větev a PR.
- Repozitář je veřejný. `goc644-materials/`, `reseni/`, `*.pptx` a `*.docx` jsou schválně v `.gitignore` a nesmí se do něj dostat, ani jejich obsah v jiné podobě.

## Struktura `docs/`

| Soubor | Obsah |
|---|---|
| `kapitola_XX_*.html` | kurz GOC644, kapitoly 1–10 |
| `goc6441_XX_*.html` | navazující kurz GOC6441, témata 1–7 |
| `cviceni_XX_*.html` | cvičení ke GOC644, 1–7 |
| `index.html` | rozcestník |
| `app.js` | seznam kapitol `COURSES` a veškeré chování stránek |
| `styles.css` | společný vzhled, barvy jako proměnné v `:root` |

- Menu, šipky, rozcestník, obsah v panelu, hlavičky bloků kódu a tlačítka Kopírovat generuje `app.js`. Do HTML je nepiš.
- Nová kapitola = nový soubor + řádek v `COURSES`. Když se změní témata kapitoly, uprav i její `topics`.
- Stránky musí fungovat i otevřené přímo ze souboru: žádné CDN, externí fonty ani inline skripty (blokuje je CSP).

## Stavba kapitoly

Pořadí: `chapter-hero`, `objectives`, číslované sekce, „Ověřte si“ (`quiz`), zdroje, `summary`. Vycházej ze stávajících stránek a jejich tříd, nové nezaváděj bez důvodu.

- Sekce: `<div class="section" id="sec-…" data-toc="Krátký název">`, uvnitř `section-num` a `h2`. Z `data-toc` vzniká obsah v panelu.
- Komponenty: `code-block` (`good`, `bad`, `data-title`, `data-lang="SQL"`, výchozí jazyk je DAX), `callout` (`key`, `info`, `warning`, `success`), `tabs`, `collapsible`, `compare`, `step`, `table-wrap`, `task` s `check-value`.
- V kódu uvnitř `<pre>` escapuj `&lt;`, `&gt;`, `&amp;`.
- Při vložení nebo přesunu sekce přečísluj následující a oprav odkazy „viz 3.15“ ve všech souborech. Zkontroluj i kotvy `#sec-…`.
- Při větší změně obsahu uprav také cíle kapitoly, shrnutí a případně kontrolní otázky.

## Texty

- Česky, vykání, krátké věty, nejdřív vysvětlit pojem a pak ukázat kód.
- Píše se „z SQL“, ne „ze SQL“.
- U prvků Power BI uváděj český název, anglický v závorce kurzívou, když pomůže.
- Příklady piš vlastní, nepřebírej je z cizích materiálů. Co o DAX tvrdíš, ověř v dokumentaci (Microsoft Learn, dax.guide).

## DAX v příkladech

- Kapitoly používají převážně zjednodušený model (`Sales`, `Product`, `Date`), některá místa a workshop AdventureWorks DW 2019. Drž se tabulek, které používá daná kapitola.
- Cvičení pracují s AdventureWorks DW 2019 (`FactInternetSales`, `DimProduct`, `DimDate` …) a navazují na sebe v jednom souboru `GOC644_cviceni.pbix`. Míry patří do tabulky `_Measures`. Změna míry se může projevit v dalších cvičeních.
- Kontrolní hodnoty (`check-value`) jsou spočítané nad databází. Nikdy je neodhaduj; když se změní zadání, musí se přepočítat.
- Formátování: mezery uvnitř závorek, každý argument na vlastním řádku, sloupce vždy s tabulkou (`Sales[Quantity]`), míry bez ní (`[Sales Amount]`).
- Proměnné nepojmenovávej vyhrazenými slovy DAX (`Key`, `Current`, `Previous`), piš třeba `ManagerKey`, `CurrentSales`.
- Když dotaz nebyl spuštěný proti modelu, řekni to.

## Úpravy souborů

- Soubory jsou v UTF-8 s konci řádků CRLF, zachovej je.
- Hromadné náhrady přes `sed` v Git Bash: `\b` se chytí i za písmenem s diakritikou (`ze SQL` našlo i „Databá**ze SQL**“). Po náhradě vždy zkontroluj `git diff`.
- Po změně stránku zobraz v prohlížeči a zkontroluj vzhled.
