// Preprocess the Obsidian "Knowledge Graph" vault into Quartz content.
// - copies notes into ./content
// - replaces dataview code blocks with <div class="qtable" ...> placeholders
// - strips links to local PDFs (we don't publish the competition PDFs)
// - emits ./quartz/static/quesiti.json consumed by the client table renderer
import { promises as fs, readFileSync } from "node:fs"
import path from "node:path"
import { execFile } from "node:child_process"
import matter from "gray-matter"

const NUL = String.fromCharCode(0)

// The competition PDFs are NOT published with the site (too heavy). They live on
// Google Drive (anyone-with-link). pdf_drive_map.json maps each vault-relative PDF
// path -> Drive fileId; transform() rewrites every [..](<../../path.pdf#page=N>)
// link into a Drive viewer URL. Keyed by forward-slash path from the vault root.
const PDF_DRIVE = JSON.parse(
  readFileSync(new URL("./pdf_drive_map.json", import.meta.url), "utf8").replace(/^﻿/, ""),
)
const missingPdf = new Set()

// Normalize a link target to a vault-root-relative forward-slash path (drop ../,
// ./, surrounding <>, a #fragment, and convert backslashes).
function normPdfPath(p) {
  return p
    .replace(/\\/g, "/")
    .replace(/#.*$/, "")
    .replace(/^<\s*/, "")
    .replace(/\s*>$/, "")
    .replace(/^(?:\.\.\/)+/, "")
    .replace(/^\.\//, "")
    .trim()
}
function driveLink(alias, rawPath, frag = "") {
  const label = (alias && alias.trim()) || "📄 Testo (PDF)"
  // public web sources (e.g. phiquadro.it / fairmath.it) pass through unchanged
  if (/^<?\s*https?:\/\//i.test(rawPath)) {
    const url = rawPath.replace(/^<\s*/, "").replace(/\s*>$/, "").trim().replace(/ /g, "%20")
    return `[${label}](${url}${frag || ""})`
  }
  const rel = normPdfPath(rawPath)
  const id = PDF_DRIVE[rel]
  if (!id) {
    missingPdf.add(rel)
    return label // keep the text, never emit a broken local link
  }
  return `[${label}](https://drive.google.com/file/d/${id}/view)`
}

// Flat-frontmatter parser. The vault's frontmatter is non-nested key: value /
// key: [a, b] pairs, but some values contain stray quotes/apostrophes/NUL bytes
// that break strict YAML. We parse leniently, then re-emit clean YAML on write.
function parseFrontmatter(raw) {
  raw = raw.split(NUL).join("")
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { data: {}, content: raw }
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w[\w.-]*):\s?(.*)$/)
    if (!kv) continue
    const key = kv[1]
    let v = kv[2].trim()
    if (v.startsWith("[") && v.endsWith("]")) {
      data[key] = v
        .slice(1, -1)
        .split(",")
        .map((x) => x.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean)
    } else {
      if (
        (v.startsWith('"') && v.endsWith('"') && v.length > 1) ||
        (v.startsWith("'") && v.endsWith("'") && v.length > 1)
      ) {
        v = v.slice(1, -1)
      }
      data[key] = v
    }
  }
  return { data, content: m[2] }
}

// PREPROCESS_VAULT / PREPROCESS_OUT override the vault and the output root (content/ +
// quartz/static/*.json) -- used by test/preprocess-siblings.test.mjs to run against a
// tiny synthetic vault in a temp dir without touching the committed content/.
const VAULT =
  process.env.PREPROCESS_VAULT ||
  "E:/giovanni/Dropbox/insegnamento/Wiligelmo/OlimpiadiMatematica/raccoltaGareMate/Knowledge Graph"
const ROOT = path.resolve(".")
const OUT = process.env.PREPROCESS_OUT ? path.resolve(process.env.PREPROCESS_OUT) : ROOT
const CONTENT = path.join(OUT, "content")
const STATIC_JSON = path.join(OUT, "quartz", "static", "quesiti.json")
const KW_JSON = path.join(OUT, "quartz", "static", "quesiti_kw.json")

// Re-stamp content/ as Dropbox-ignored (NTFS com.dropbox.ignored alternate data stream)
// after each regen — main() recreates the dir, which drops any prior flag. content/ stays
// git-tracked (git syncs it to CI); this only stops Dropbox cloud-syncing the thousands of
// generated files. Windows-only, best-effort (never fail the build).
async function markDropboxIgnored(dir) {
  // Windows: NTFS alternate data stream. macOS: xattr com.dropbox.ignored. Both are the
  // per-OS way Dropbox marks a path "ignored". Linux (CI) has no Dropbox → no-op. Never
  // throws — the flag is a nicety, not required for the build.
  try {
    if (process.platform === "win32") {
      await fs.writeFile(`${dir}:com.dropbox.ignored`, "1")
    } else if (process.platform === "darwin") {
      await new Promise((res) =>
        execFile("xattr", ["-w", "com.dropbox.ignored", "1", dir], () => res()),
      )
    }
  } catch {}
}

// Public site base (must match baseUrl in quartz.config.yaml). Used to build ABSOLUTE
// links inside raw-HTML blocks — wikilinks ([[..]]) are only resolved in markdown text,
// never inside a raw HTML block, so the area-hero chips below can't use them. The
// homepage generator further down hardcodes the same base.
const SITE = "https://raccolta-gare-mate.pages.dev"
// Per-tipo eyebrow + fallback lead for the concept-page hero (Design "area" view).
const TIPO_HERO = {
  cluster: { eyebrow: "Macro-area", lead: "quesiti in questa macro-area." },
  topic: { eyebrow: "Argomento", lead: "quesiti classificati sotto questo argomento." },
  method: { eyebrow: "Metodo", lead: "quesiti risolti con questo metodo." },
  skill: { eyebrow: "Abilità", lead: "quesiti che richiedono questa abilità." },
}
// 2832 -> "2.832" (Italian thousands separator)
const itNum = (n) =>
  String(n)
    .replace(/\./g, "")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
// ["a","b","c"] -> "a, b e c"
const joinE = (a) =>
  a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " e " + a[a.length - 1]

// Concept pages (Clusters/Topics/Methods/Skills) get the Claude-Design "area" hero: a
// surface card carrying eyebrow + title + a lead line with the quesito count, and — for
// clusters — chips linking each child topic. Returns { hero, tail } (tail = the untouched
// "## Quesiti" section, still markdown, transformed by the caller) or null for other notes.
function buildSectionHero(data, content) {
  const meta = TIPO_HERO[data.tipo]
  if (!meta) return null
  const title = String(data.title || "").trim()
  const qIdx = content.search(/^##\s+Quesiti\s*$/m)
  const intro = qIdx >= 0 ? content.slice(0, qIdx) : content
  const tail = qIdx >= 0 ? content.slice(qIdx) : ""
  const countM = intro.match(/\*\*\s*([\d.]+)\s*\*\*/)
  const count = countM ? itNum(countM[1]) : ""
  // cluster child topics: "- [[topic_id|Name]] — N quesiti"
  const chips = [...intro.matchAll(/^-\s*\[\[([^\]|]+)\|([^\]]+)\]\]\s*—\s*(\d[\d.]*)/gm)].map(
    (m) => ({
      id: m[1].trim(),
      name: m[2].trim(),
      n: itNum(m[3]),
    }),
  )
  const leadBody = chips.length
    ? "quesiti su " + joinE(chips.map((c) => c.name.toLowerCase())) + "."
    : meta.lead
  const lead = count ? `<p class="area-hero-lead"><strong>${count}</strong> ${leadBody}</p>` : ""
  const chipHtml = chips.length
    ? `<div class="area-hero-chips">${chips
        .map(
          (c) =>
            `<a class="area-chip" href="${SITE}/Topics/${c.id}"><span class="area-chip-name">${c.name}</span><span class="area-chip-n">${c.n}</span></a>`,
        )
        .join("")}</div>`
    : ""
  const hero = `<div class="area-hero"><div class="area-hero-eyebrow">${meta.eyebrow}</div><h1 class="area-hero-title">${title}</h1>${lead}${chipHtml}</div>`
  return { hero, tail }
}

// --- Hidden full-text keyword index --------------------------------------------
// For each quesito we extract the meaningful words of its statement (and any
// solution) so the table search can offer a "search full content" mode without
// shipping whole notes. Stopwords (it/en/pt/fr) + domain boilerplate are removed;
// the result is a deduped, space-joined keyword string per note href. Never shown.
const STOPWORDS = new Set(
  // Italian
  (
    "ad ai al alla alle allo agli anche ancora avere aveva avevano che chi ci coi col come con cosa cui da dai dal dalla dalle dallo degli dei del della delle dello di dove due ecco ed era erano essere fa fare fino fra gli ha hai hanno ho il in io la le lei li lo loro ma me mentre mi mia mie miei mio ne negli nei nel nella nelle nello no noi non nostra nostre nostri nostro o od ogni ognuno oppure per perche perché piu più po poi puo può qual quale quali quando quanta quante quanti quanto quasi quel quella quelle quelli quello questa queste questi questo qui se sei senza si sia siamo siete solo sono sopra sotto sta stata state stati stato su sua sue sui sul sulla sulle sullo suo suoi tra tre tu tua tue tuo tuoi tutta tutte tutti tutto un una uno vi voi " +
    // English
    "a об an and are as at be been but by can did do does each for from had has have he her here him his how i if in into is it its no not of on one or our so that the their them then there these they this to too two up was we were what when where which who will with you your " +
    // Portuguese / French common
    "as os um uma para com que dos das nao não por mais como ou se da de do em no na os un une le la les des du dans et est il elle pour qui que pas sur au aux ce " +
    // domain boilerplate that appears in every note
    "apri pdf fonte sorgente risposta topic area abilita abilità metodo metodi skill quesito problema gara testo soluzione soluzioni pag pagina prove prova"
  )
    .split(/\s+/)
    .filter(Boolean),
)

function keywords(content) {
  // keep only the statement: drop the metadata footer (Topic/Area/Risposta/Fonte…)
  const body = content.split(/\n\*\*(?:Topic|Area|Abilit|Risposta|Fonte|Metod|Skill)/)[0]
  const cleaned = body
    .replace(/\[\[[^\]]*\]\]/g, " ") // wikilinks
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ") // md links
    .replace(/[`*_>#|]/g, " ") // md syntax
    .toLowerCase()
    .replace(/[^a-zà-ÿ\s]/g, " ") // letters only (drop digits/punct/symbols)
  const seen = new Set()
  for (const w of cleaned.split(/\s+/)) {
    if (w.length < 3 || STOPWORDS.has(w)) continue
    seen.add(w)
  }
  return [...seen].join(" ")
}

// Replicate Quartz's slugifyFilePath (quartz/util/path.ts: sluggify)
function sluggify(s) {
  return s
    .split("/")
    .map((seg) =>
      seg
        .replace(/\s/g, "-")
        .replace(/&/g, "-and-")
        .replace(/%/g, "-percent")
        .replace(/\?/g, "")
        .replace(/#/g, ""),
    )
    .join("/")
    .replace(/\/$/, "")
}
function slugFromRel(rel) {
  const noExt = rel.replace(/\.md$/, "").split(path.sep).join("/")
  return sluggify(noExt)
}
// Lowercase only the basename (keep folder case). Quartz v5 emits each page at its
// FILE path (case-preserved) while OFM resolves wikilinks to lowercase hrefs, so the
// content filenames must be lowercase for links/graph/backlinks to resolve.
function loRel(rel) {
  return path.join(path.dirname(rel), path.basename(rel).toLowerCase())
}
// Escape HTML-significant chars for values embedded in raw-HTML marker attributes.
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])

// Parse dataview body -> {field, values[]} from contains(FIELD, "VAL") pairs
function parseDataview(body) {
  const m = [...body.matchAll(/contains\(\s*(\w+)\s*,\s*"([^"]+)"\s*\)/g)]
  if (!m.length) return null
  return { field: m[0][1], values: m.map((x) => x[2]) }
}

function transform(content) {
  content = content.replace(/```dataview\s*\n([\s\S]*?)```/g, (full, body) => {
    const spec = parseDataview(body)
    if (!spec) return ""
    return `<div class="qtable" data-field="${spec.field}" data-values="${spec.values.join(",")}"></div>`
  })
  // angle-bracket form: [alias](<../../some path/file.pdf#page=N>) — path may contain spaces
  content = content.replace(/\[([^\]]*)\]\(<([^>]*?\.pdf)(#[^>]*)?>\)/gi, (_m, a, p, f) =>
    driveLink(a, p, f),
  )
  // plain form: [alias](../../file.pdf#page=N) — no spaces
  content = content.replace(/\[([^\]]*)\]\(\s*([^)\s]*?\.pdf)(#[^)\s]*)?\s*\)/gi, (_m, a, p, f) =>
    driveLink(a, p, f),
  )
  // drop the now-redundant backticked source path in "Sorgente: `path.pdf` · …"
  content = content.replace(/`[^`]*\.pdf`/gi, "")
  content = content.replace(/Sorgente:\s*·\s*/g, "Sorgente: ")
  content = content.replace(/·\s*·/g, "·")
  content = content.replace(/ ·\s*$/gm, "")
  return content
}

// Bilingual: merge hidden translation siblings into a quesito body (same shape as
// site-fisica's mergeSiblings). Emits one <div class="qlang-switch" data-default="<orig>">
// then the original-language body, then per sibling language a
// <div class="qlang-split" data-lang="<l>"> + its body. qlang.inline.ts partitions on
// these markers and toggles by flag. Order is deterministic: it, en, then the others
// alphabetically. A sibling whose lang equals the original language is skipped.
// Returns { body, langs } (langs = sibling languages actually merged).
const LANG_RANK = { it: 0, en: 1 }
const langCmp = (a, b) => (LANG_RANK[a] ?? 2) - (LANG_RANK[b] ?? 2) || a.localeCompare(b)
function mergeSiblings(key, body, origin, siblings, stats) {
  const byLang = siblings.get(key)
  if (!byLang) return { body, langs: [] }
  const orig = String(origin || "it").trim().toLowerCase()
  const langs = []
  for (const lang of [...byLang.keys()].sort(langCmp)) {
    if (lang === orig) {
      if (stats) {
        stats.sameLang++
        console.warn(`WARN: sibling ${byLang.get(lang).rel} has lang=${lang} = original language of ${key}; skipped`)
      }
      continue
    }
    langs.push(lang)
  }
  if (!langs.length) return { body, langs }
  let merged = `<div class="qlang-switch" data-default="${orig}"></div>\n\n` + body
  for (const lang of langs)
    merged += `\n\n<div class="qlang-split" data-lang="${lang}"></div>\n\n` + byLang.get(lang).body
  return { body: merged, langs }
}

// Each translation sibling in the vault carries a back-link to its original on a line
// of its own, usually right under "**Answer:** …": `[[src_kangourou_2018_ecolier_finale__QE3]]`.
// It stays in the vault (Obsidian navigation) but on the site it rendered the raw internal
// code at the end of every translated text (after a soft line break, so it read
// "Answer: 1 src_…__QE3"). Same rule as raccolta-gare-fisica (scripts/siblings.mjs,
// stripLoneBacklink): only a line whose ENTIRE content, after trimming, is exactly
// `[[<translation_of>]]` is dropped (no alias, no #heading, nothing else on the line, never
// any other link). Compared NFC + case-insensitive (Obsidian links are case-insensitive).
// Safety net for the same link glued to the end of an "Answer:/Risposta:" line: only the
// trailing exact `[[<translation_of>]]` token goes, the answer text before it stays.
// Returns { body, removed, inline }.
const backlinkKey = (s) => String(s ?? "").normalize("NFC").trim().toLowerCase()
const ANSWER_TAIL_RE = /^(\s*\**\s*(?:Answer|Risposta|Resposta|Réponse|Respuesta)\s*:?\s*\**\s*:?.*?\S?)[ \t]*\[\[([^\]|#\n]+)\]\][ \t]*$/i
export function stripLoneBacklink(body, translationOf) {
  const want = backlinkKey(`[[${translationOf ?? ""}]]`)
  let removed = 0
  let inline = 0
  const out = []
  for (const line of String(body ?? "").split("\n")) {
    if (backlinkKey(line) === want) {
      removed++
      continue
    }
    const m = ANSWER_TAIL_RE.exec(line)
    if (m && backlinkKey(`[[${m[2]}]]`) === want) {
      inline++
      out.push(m[1].replace(/[ \t]+$/, ""))
      continue
    }
    out.push(line)
  }
  return { body: removed || inline ? out.join("\n") : body, removed, inline }
}

// Dropbox conflict copies ("… (desktop-xyz's conflicted copy 2026-11-27).md", in Italian
// "… (copia in conflitto di …).md") are never content: skip them everywhere, so a sync
// conflict in the vault can't publish duplicate quesiti (case: 7/12/2026, 97 duplicates).
const CONFLICT_RE = /conflicted copy|copia in conflitto/i
let conflictSkipped = 0

async function walk(dir, base = dir, out = []) {
  for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name)
    if (CONFLICT_RE.test(ent.name)) { conflictSkipped++; continue }
    if (ent.isDirectory()) await walk(full, base, out)
    else if (ent.name.endsWith(".md")) out.push(path.relative(base, full))
  }
  return out
}

// Decorative section illustrations (quartz/static/decor/<file>.png) are injected at
// the top of each Cluster/Topic/Method/Skill note. The decor filename is the note
// basename sanitized the same way as gen_decor.mjs.
const DECOR_DIR = path.join(ROOT, "quartz", "static", "decor")
const DECOR_FOLDERS = new Set(["Clusters", "Topics", "Methods", "Skills"])
// lowercase: crawl-links slugifies img src to lowercase, and GitHub Pages is
// case-sensitive, so the decor files (and refs) must be lowercase to match.
const decorSanitize = (s) => s.toLowerCase().replace(/[^a-z0-9_-]+/g, "-")
let decorSet = new Set()

async function main() {
  await fs.rm(CONTENT, { recursive: true, force: true })
  await fs.mkdir(CONTENT, { recursive: true })
  await markDropboxIgnored(CONTENT)
  try {
    decorSet = new Set(await fs.readdir(DECOR_DIR))
  } catch {
    decorSet = new Set()
  }
  let files = await walk(VAULT)
  {
    // Le note madre segnate `escluso_dal_sito: true` (Archimede 2024/2025/2026 triennio Q17: «Il
    // problema 17 non c'è in questa prova») non vanno pubblicate, né loro né le sorelle `__en`/`__it`.
    // Prima la chiave nel frontmatter c'era ma il preprocess non la leggeva (QA 15/12/2026).
    const excluded = new Set()
    for (const rel of files) {
      if (!rel.endsWith(".md")) continue
      const head = (await fs.readFile(path.join(VAULT, rel), "utf8")).slice(0, 4000)
      const m = head.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      // solo le note madre: le sorelle tradotte (`secondary: true`) con lo stesso flag (32 EN di
      // Archimede 2026, «escluse finché Kepler e Giovanni non danno l'OK») restano come oggi
      if (m && /^escluso_dal_sito:\s*true\s*$/m.test(m[1]) && !/^secondary:\s*true\s*$/m.test(m[1])) excluded.add(path.basename(rel, ".md"))
    }
    if (excluded.size) {
      const before = files.length
      files = files.filter((rel) => {
        const b = path.basename(rel, ".md")
        return !excluded.has(b) && !excluded.has(b.replace(/__[a-z]{2}$/, ""))
      })
      console.log(`escluso_dal_sito: ${excluded.size} note escluse (${before - files.length} file con le sorelle)`)
    }
  }
  if (conflictSkipped) console.warn(`WARN: skipped ${conflictSkipped} Dropbox conflicted copies in the vault`)
  const quesiti = []
  const kwIndex = {}
  let written = 0
  let decorated = 0
  let merged = 0 // quesiti that received at least one translation block
  let mergedBlocks = 0 // total qlang-split blocks emitted (one per sibling language)
  const sibStats = { sameLang: 0, dupes: 0, noLang: 0, backlinkBlocks: 0, backlinkLines: 0, backlinkInline: 0 }

  // Bilingual pass 1: collect hidden translation siblings, keyed by the default
  // basename they translate: key -> Map(lang -> {lang, body, mtime, rel}). A quesito can
  // have several siblings (e.g. __en.md AND __it.md); all are kept, one per language.
  // Two siblings with the same lang for the same quesito: keep the newest (mtime) and
  // warn. Siblings are NEVER written or indexed (skipped in the main loop); their body
  // is merged into the default page below.
  const siblings = new Map()
  for (const rel of files) {
    const raw = await fs.readFile(path.join(VAULT, rel), "utf8")
    const { data, content } = parseFrontmatter(raw)
    if (String(data.secondary) === "true" && data.translation_of) {
      const key = String(data.translation_of).toLowerCase()
      const lang = String(data.lang || "").trim().toLowerCase()
      if (!lang) {
        sibStats.noLang++
        console.warn(`WARN: sibling ${rel} has no lang; skipped`)
        continue
      }
      const { mtimeMs: mtime } = await fs.stat(path.join(VAULT, rel))
      if (!siblings.has(key)) siblings.set(key, new Map())
      const byLang = siblings.get(key)
      const prev = byLang.get(lang)
      // drop the vault back-link [[<translation_of>]] on the RAW body (before transform /
      // fix-content-links rewrite it into a gara#qNN link)
      const lone = stripLoneBacklink(content, data.translation_of)
      if (lone.removed || lone.inline) {
        sibStats.backlinkBlocks++
        sibStats.backlinkLines += lone.removed
        sibStats.backlinkInline += lone.inline
      }
      const cur = { lang, body: transform(lone.body), mtime, rel }
      if (prev) {
        sibStats.dupes++
        // newest wins; equal mtime -> lexicographically last path (deterministic)
        const keepCur = cur.mtime > prev.mtime || (cur.mtime === prev.mtime && rel > prev.rel)
        const [kept, dropped] = keepCur ? [cur, prev] : [prev, cur]
        console.warn(
          `WARN: duplicate ${lang} sibling for ${key}: kept ${kept.rel} (newest), dropped ${dropped.rel}`,
        )
        if (!keepCur) continue
      }
      byLang.set(lang, cur)
    }
  }

  // --- SPA: group quesiti by gara stem -> ONE reader page per gara ---
  // Quesito files are Quesiti/src_<family>_<year>_<level>__QNN.md; the gara index note
  // is Quesiti/src_<...>.md (no __QNN). We group atoms under the stem's slug so the
  // container pass below emits one reader page at the gara's own slug (Quesiti/<stem>),
  // replacing BOTH the ~19k per-quesito pages AND the old gara index page.
  const gareAtoms = new Map() // stemSlug -> [{ rel, base, atomId }]
  const gareParents = new Map() // stemSlug -> rel of the <stem>.md gara index note
  // old atom href (Quesiti/<stem>__qnn) -> Quesiti/<stem>#<atomId>. Built HERE (not in the
  // container pass) because the main loop below repoints quesiti.json / keyword hrefs.
  const atomFrag = new Map()
  for (const rel of files) {
    if (rel.split(path.sep)[0] !== "Quesiti") continue
    const { data: gd } = parseFrontmatter(await fs.readFile(path.join(VAULT, rel), "utf8"))
    if (String(gd.secondary) === "true") continue // translation sibling, merged not atomized
    const base = path.basename(rel, ".md")
    const usc = base.indexOf("__")
    const stemSlugOf = (b) => slugFromRel(loRel(path.join(path.dirname(rel), b + ".md")))
    if (usc < 0) {
      gareParents.set(stemSlugOf(base), rel) // gara index note
      continue
    }
    const stem = stemSlugOf(base.slice(0, usc))
    const atomId = base.slice(usc + 2).toLowerCase() // "q05"
    if (!gareAtoms.has(stem)) gareAtoms.set(stem, [])
    gareAtoms.get(stem).push({ rel, base, atomId })
    atomFrag.set(slugFromRel(loRel(rel)), `${stem}#${atomId}`)
  }
  for (const list of gareAtoms.values())
    list.sort((a, b) => a.atomId.localeCompare(b.atomId, "en", { numeric: true }))

  for (const rel of files) {
    const raw = await fs.readFile(path.join(VAULT, rel), "utf8")
    const { data, content } = parseFrontmatter(raw)
    if (String(data.secondary) === "true") continue // never emit / index siblings
    // SPA: quesito atoms and gara-index parents-with-atoms are emitted by the container
    // pass below (one reader page per gara) -- skip their classic per-file page.
    let skipQuesitoPage = false
    if (rel.split(path.sep)[0] === "Quesiti") {
      const slug = slugFromRel(loRel(rel))
      if (path.basename(rel, ".md").includes("__") || gareAtoms.has(slug)) skipQuesitoPage = true
    }
    // Concept pages render the design's area-hero card; everything else transforms as-is.
    const built = buildSectionHero(data, content)
    let newContent = built ? built.hero + "\n\n" + transform(built.tail) : transform(content)
    // inject decor image for section notes
    const top = rel.split(path.sep)[0]
    if (DECOR_FOLDERS.has(top)) {
      const fileName = decorSanitize(path.basename(rel, ".md")) + ".webp"
      if (decorSet.has(fileName)) {
        const slug = slugFromRel(rel)
        const prefix = "../".repeat((slug.match(/\//g) || []).length)
        newContent =
          `<img class="section-decor" src="${prefix}static/decor/${fileName}" alt="" loading="lazy">\n\n` +
          newContent
        decorated++
      }
    }
    // Bilingual merge: append one qlang-split block per translated sibling language, so
    // qlang.inline.ts can partition the article DOM and toggle language. Only for
    // quesito pages that actually have a translation.
    if (data.tipo === "quesito") {
      const m = mergeSiblings(
        path.basename(rel, ".md").toLowerCase(),
        newContent,
        data.lang,
        siblings,
        sibStats,
      )
      if (m.langs.length) {
        newContent = m.body
        merged++
        mergedBlocks += m.langs.length
      }
    }
    if (!skipQuesitoPage) {
      const dest = path.join(CONTENT, loRel(rel))
      await fs.mkdir(path.dirname(dest), { recursive: true })
      // meta description dal template sui metadati (mai testo scritto a mano), solo se manca
      if (built && !data.description) {
        const m = built.hero.match(
          /area-hero-eyebrow">([^<]*)<.*?area-hero-title">([^<]*)<(?:.*?area-hero-lead">(.*?)<\/p>)?/s,
        )
        if (m) {
          const lead = (m[3] || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
          data.description = `${m[1]}: ${m[2]}.${lead ? " " + lead : ""} Raccolta Gare di Matematica.`
        }
      }
      await fs.writeFile(dest, matter.stringify(newContent, data))
      written++
    }
    if (data.tipo === "quesito") {
      const oldHref = slugFromRel(loRel(rel))
      const href = atomFrag.get(oldHref) ?? oldHref
      const kw = keywords(content)
      if (kw) kwIndex[href] = kw
      quesiti.push({
        href,
        competition: data.competition ?? "",
        quesito: data.quesito ?? "",
        summary: data.summary ?? "",
        answer: "", // letter stays in the page details only; not in quesiti.json
        topics: data.topics ?? [],
        methods: data.methods ?? [],
        skills: data.skills ?? [],
        level: data.level ?? "",
        family: data.family ?? "",
        year: data.year ?? "",
        country: data.country ?? "",
        modalita: data.modalita ?? "",
      })
    }
  }
  // --- SPA: emit one reader page per gara stem ---
  // Each page concatenates every quesito's transformed body behind an inline atom-split
  // marker; atomRouter.inline.ts partitions on those markers client-side. Bilingual atoms
  // keep their qlang-switch/qlang-split blocks inside the atom blob (qlang.inline.ts owns
  // them; atomRouter carries the blob opaquely and re-pokes qlang after each swap).
  let gareEmitted = 0
  // etichette degli argomenti (id -> titolo) per le meta description delle gare
  const topicLabel = new Map()
  for (const rel of files) {
    if (rel.split(path.sep)[0] !== "Topics") continue
    const { data: td } = parseFrontmatter(await fs.readFile(path.join(VAULT, rel), "utf8"))
    topicLabel.set(String(td.concept_id || path.basename(rel, ".md")), String(td.title || ""))
  }
  const usedDesc = new Set()
  for (const [stemSlug, atoms] of gareAtoms) {
    const parentRel = gareParents.get(stemSlug)
    const pdata = parentRel
      ? parseFrontmatter(await fs.readFile(path.join(VAULT, parentRel), "utf8")).data
      : {}
    const blocks = []
    const topicCount = new Map()
    for (const a of atoms) {
      const { data: adata, content: acontent } = parseFrontmatter(
        await fs.readFile(path.join(VAULT, a.rel), "utf8"),
      )
      // bilingual merge: identical shape to the main-loop block above (counted there)
      const body = mergeSiblings(
        path.basename(a.rel, ".md").toLowerCase(),
        transform(acontent),
        adata.lang,
        siblings,
        null,
      ).body
      const atomTitle = adata.quesito ? `Quesito ${adata.quesito}` : a.atomId.toUpperCase()
      for (const t of adata.topics || []) topicCount.set(t, (topicCount.get(t) || 0) + 1)
      const atags = [].concat(adata.topics || [], adata.methods || [], adata.skills || [])
      blocks.push(
        `\n\n<span class="atom-split" id="${a.atomId}" data-atom="${a.atomId}" ` +
          `data-title="${esc(atomTitle)}" data-tags="${esc(atags.join(","))}"></span>\n\n` +
          body.trim(),
      )
    }
    const data = {
      title: pdata.title || stemSlug,
      tipo: "gara",
      competition: pdata.competition ?? "",
      family: pdata.family ?? "",
      year: pdata.year ?? "",
      level: pdata.level ?? "",
    }
    {
      // meta description: gara, anno, livello, paese, numero di quesiti, argomenti più frequenti
      const topTopics = [...topicCount.entries()]
        .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
        .map(([t]) => topicLabel.get(t) || "")
        .filter(Boolean)
        .slice(0, 3)
      const comp = String(pdata.competition || data.title)
      const bits = [pdata.year, pdata.level, pdata.country].map((x) => String(x ?? "").trim()).filter(Boolean)
      const extra = bits.filter((b) => !comp.includes(b))
      let desc =
        `${comp}: ${atoms.length} ${atoms.length === 1 ? "quesito" : "quesiti"}` +
        (extra.length ? ` (${extra.join(", ")})` : "") +
        (topTopics.length ? `. Argomenti principali: ${topTopics.join(", ")}.` : ".")
      if (usedDesc.has(desc)) desc = desc.replace(/\.$/, "") + ` — pagina ${stemSlug.replace(/^Quesiti\//, "")}.`
      usedDesc.add(desc)
      data.description = desc
    }
    const dest = path.join(CONTENT, parentRel ? loRel(parentRel) : `${stemSlug}.md`)
    await fs.mkdir(path.dirname(dest), { recursive: true })
    await fs.writeFile(
      dest,
      matter.stringify(
        `<div class="atom-reader" data-gara="${esc(stemSlug)}"></div>\n\n` + blocks.join("\n\n"),
        data,
      ),
    )
    gareEmitted++
  }
  console.log(`SPA: emitted ${gareEmitted} gara reader pages`)

  // --- Pagine indice (cartelle e etichette) con meta description da template sui dati ---
  // Quartz le genera da solo e senza descrizione; un index.md con frontmatter gliela dà.
  {
    const nFiles = (dir) => files.filter((r) => r.split(path.sep)[0] === dir).length
    const nQ = quesiti.length
    const nG = gareAtoms.size
    const it = (n) => itNum(String(n))
    const clusterNames = files
      .filter((r) => r.split(path.sep)[0] === "Clusters")
      .map((r) => path.basename(r, ".md"))
    const idx = {
      "Clusters/index.md": [
        "Clusters",
        `Le ${nFiles("Clusters")} macro-aree della raccolta di gare di matematica (${clusterNames.join("; ")}): ogni area riunisce argomenti e quesiti, ${it(nQ)} quesiti in ${it(nG)} gare.`,
      ],
      "Topics/index.md": [
        "Topics",
        `I ${nFiles("Topics")} argomenti di matematica con cui sono classificati i ${it(nQ)} quesiti di ${it(nG)} gare: algebra, aritmetica, combinatoria, geometria e altri.`,
      ],
      "Methods/index.md": [
        "Methods",
        `I ${nFiles("Methods")} metodi risolutivi (casework, induzione, invarianti, doppio conteggio e altri) con i quesiti che li usano, su ${it(nQ)} quesiti di ${it(nG)} gare.`,
      ],
      "Skills/index.md": [
        "Skills",
        `Le ${nFiles("Skills")} abilità richieste dai quesiti (manipolazione algebrica, ragionamento geometrico, modellizzazione e altre), su ${it(nQ)} quesiti di ${it(nG)} gare.`,
      ],
      "tags/index.md": [
        "Indice etichette",
        `Indice delle etichette della raccolta di gare di matematica: macro-aree, argomenti, metodi e abilità con cui sono classificati i ${it(nQ)} quesiti.`,
      ],
      "tags/graph.md": [
        "graph",
        `Etichette di classificazione della raccolta di gare di matematica: macro-aree, argomenti, metodi e abilità (${it(nQ)} quesiti di ${it(nG)} gare).`,
      ],
      "tags/graph/cluster.md": [
        "graph/cluster",
        `Le ${nFiles("Clusters")} macro-aree della raccolta di gare di matematica, con gli argomenti che ciascuna comprende.`,
      ],
      "tags/graph/topic.md": [
        "graph/topic",
        `I ${nFiles("Topics")} argomenti di matematica della raccolta, con il numero di quesiti classificati sotto ciascuno.`,
      ],
      "tags/graph/method.md": [
        "graph/method",
        `I ${nFiles("Methods")} metodi risolutivi della raccolta, con i quesiti che si risolvono con ciascuno.`,
      ],
      "tags/graph/skill.md": [
        "graph/skill",
        `Le ${nFiles("Skills")} abilità richieste dai quesiti della raccolta, con i quesiti che le mettono alla prova.`,
      ],
    }
    for (const [rel, [title, description]] of Object.entries(idx)) {
      const dest = path.join(CONTENT, rel)
      try {
        await fs.access(dest) // non sovrascrive una pagina che esiste già
        continue
      } catch {}
      await fs.mkdir(path.dirname(dest), { recursive: true })
      await fs.writeFile(dest, matter.stringify(description + "\n", { title, description }))
    }
    console.log(`index pages with description: ${Object.keys(idx).length}`)
  }

  await fs.mkdir(path.dirname(STATIC_JSON), { recursive: true })
  await fs.writeFile(STATIC_JSON, JSON.stringify(quesiti))
  await fs.writeFile(KW_JSON, JSON.stringify(kwIndex))
  console.log(
    `keyword index: ${Object.keys(kwIndex).length} notes, ${(JSON.stringify(kwIndex).length / 1e6).toFixed(1)}MB`,
  )

  // copy attachments so ![[img]] embeds render on the published site too
  try {
    await fs.cp(path.join(VAULT, "_attachments"), path.join(CONTENT, "_attachments"), {
      recursive: true,
      filter: (src) => !CONFLICT_RE.test(path.basename(src)),
    })
  } catch (e) {
    console.log("attachments copy skipped:", e.message)
  }

  // Homepage
  const home = `---
title: Raccolta Gare di Matematica
---

<section class="home-hero">
  <img class="home-hero-ornament" src="static/decor/hero-ornament.webp" alt="" aria-hidden="true" loading="lazy">
  <div class="home-hero-inner home-hero-grid">
    <div class="home-hero-copy">
      <div class="home-hero-eyebrow">Archivio didattico · Open · it / en</div>
      <h1 class="home-hero-title">Le gare di matematica,<br><em>coltivate</em> e catalogate.</h1>
      <p class="home-hero-lead">Un archivio vivo di <strong>18.900 quesiti</strong> — Giochi di Archimede, Kangourou, Cesenatico e gare internazionali — con testo, risposta e classificazione per argomento, metodo e abilità.</p>
      <div class="home-hero-cta">
        <a class="btn-primary" href="Clusters/">Esplora l'archivio</a>
        <a class="btn-ghost" href="cerca">Ricerca per tag →</a>
      </div>
      <div class="home-hero-stats">
        <div class="stat"><span class="stat-n">18.900</span><span class="stat-l">Quesiti</span></div>
        <div class="stat"><span class="stat-n">630</span><span class="stat-l">Gare</span></div>
        <div class="stat"><span class="stat-n">12</span><span class="stat-l">Argomenti</span></div>
      </div>
    </div>
    <div class="home-hero-media">
      <div class="home-hero-figure">
        <img src="static/decor/hero-compass.webp" alt="Emblema della geometria — compasso e figure" loading="lazy">
      </div>
      <div class="home-hero-chip">
        <div class="home-hero-chip-label">Classificato per</div>
        <div class="home-hero-chip-tags"><span>argomento</span><span>metodo</span><span>abilità</span></div>
      </div>
    </div>
  </div>
</section>

<section class="home-section">
  <div class="home-section-head">
    <div>
      <div class="eyebrow">— Le quattro macro-aree</div>
      <h2 class="home-h2">Esplora per area</h2>
    </div>
    <p class="home-section-note">Ogni quesito è ricondotto a una delle quattro aree fondamentali della matematica olimpica.</p>
  </div>
  <div class="area-grid">
    <a class="area-card" href="Clusters/aritmetica-e-teoria-dei-numeri">
      <span class="area-banner"><img class="area-emblem" src="static/decor/aritmetica-e-teoria-dei-numeri.webp" alt="" loading="lazy"></span>
      <span class="area-body">
        <span class="area-n">3.259</span>
        <span class="area-name">Aritmetica e Teoria dei Numeri</span>
        <span class="area-desc">Interi, divisibilità, congruenze, cifre.</span>
        <span class="area-go">apri →</span>
      </span>
    </a>
    <a class="area-card" href="Clusters/combinatoria,-logica-e-probabilita">
      <span class="area-banner"><img class="area-emblem" src="static/decor/combinatoria-logica-e-probabilita.webp" alt="" loading="lazy"></span>
      <span class="area-body">
        <span class="area-n">3.328</span>
        <span class="area-name">Combinatoria, Logica e Probabilità</span>
        <span class="area-desc">Conteggi, strategie, casualità.</span>
        <span class="area-go">apri →</span>
      </span>
    </a>
    <a class="area-card" href="Clusters/geometria">
      <span class="area-banner"><img class="area-emblem" src="static/decor/geometria.webp" alt="" loading="lazy"></span>
      <span class="area-body">
        <span class="area-n">2.832</span>
        <span class="area-name">Geometria</span>
        <span class="area-desc">Piano, spazio, analitica, trigonometria.</span>
        <span class="area-go">apri →</span>
      </span>
    </a>
    <a class="area-card" href="Clusters/algebra-e-analisi">
      <span class="area-banner"><img class="area-emblem" src="static/decor/algebra-e-analisi.webp" alt="" loading="lazy"></span>
      <span class="area-body">
        <span class="area-n">1.829</span>
        <span class="area-name">Algebra e Analisi</span>
        <span class="area-desc">Equazioni, funzioni, disuguaglianze.</span>
        <span class="area-go">apri →</span>
      </span>
    </a>
  </div>
</section>

<section class="home-section">
  <div class="class-lists">
    <div class="class-col">
      <div class="class-eyebrow">Argomenti · 12</div>
      <a class="class-row" href="Topics/topic_aritmetica"><span>Aritmetica / Teoria dei Numeri</span><span class="class-n">3.295</span></a>
      <a class="class-row" href="Topics/topic_combinatoria"><span>Combinatoria</span><span class="class-n">2.191</span></a>
      <a class="class-row" href="Topics/topic_geometria_piana"><span>Geometria piana</span><span class="class-n">2.179</span></a>
      <a class="class-row" href="Topics/topic_algebra"><span>Algebra</span><span class="class-n">1.504</span></a>
      <a class="class-row" href="Topics/topic_logica"><span>Logica, giochi, strategie</span><span class="class-n">1.257</span></a>
      <a class="class-row" href="Topics/topic_geometria_solida"><span>Geometria solida</span><span class="class-n">603</span></a>
      <a class="class-more" href="Topics/">Tutti gli argomenti →</a>
    </div>
    <div class="class-col">
      <div class="class-eyebrow">Metodi · 21</div>
      <a class="class-row" href="Methods/method_conteggio"><span>Conteggio combinatorio</span><span class="class-n">1.189</span></a>
      <a class="class-row" href="Methods/method_congruenze"><span>Congruenze</span><span class="class-n">976</span></a>
      <a class="class-row" href="Methods/method_casework"><span>Analisi per casi</span><span class="class-n">779</span></a>
      <a class="class-row" href="Methods/method_fattorizzazione"><span>Fattorizzazione</span><span class="class-n">570</span></a>
      <a class="class-row" href="Methods/method_coordinate"><span>Metodo delle coordinate</span><span class="class-n">440</span></a>
      <a class="class-row" href="Methods/method_estremalita"><span>Principio di estremalità</span><span class="class-n">424</span></a>
      <a class="class-more" href="Methods/">Tutti i metodi →</a>
    </div>
    <div class="class-col">
      <div class="class-eyebrow">Abilità · 9</div>
      <a class="class-row" href="Skills/skill_ragionamento_geometrico"><span>Ragionamento geometrico</span><span class="class-n">2.275</span></a>
      <a class="class-row" href="Skills/skill_conteggio_sistematico"><span>Conteggio sistematico</span><span class="class-n">1.436</span></a>
      <a class="class-row" href="Skills/skill_casework_accurato"><span>Casework accurato</span><span class="class-n">1.397</span></a>
      <a class="class-row" href="Skills/skill_manipolazione_algebrica"><span>Manipolazione algebrica</span><span class="class-n">1.367</span></a>
      <a class="class-row" href="Skills/skill_modellizzazione"><span>Modellizzazione</span><span class="class-n">875</span></a>
      <a class="class-row" href="Skills/skill_riconoscimento_pattern"><span>Riconoscimento di pattern</span><span class="class-n">601</span></a>
      <a class="class-more" href="Skills/">Tutte le abilità →</a>
    </div>
  </div>
</section>

<section class="home-closing">
  <div class="closing-grid">
    <div class="closing-credits">
      <h2>Crediti e fonti</h2>
      <p>I testi delle prove sono proprietà dei rispettivi <strong>enti organizzatori</strong>, qui citati come fonte. Questo è un archivio <strong>didattico, senza scopo di lucro</strong>: i quesiti sono raccolti, tradotti e classificati a fini di studio. Per segnalazioni o richieste di rimozione: <a href="mailto:gio.borghi@gmail.com">gio.borghi@gmail.com</a>.</p>
      <p><strong>Italia.</strong> I <em>Giochi di Archimede</em>, la <em>Gara Nazionale</em> (Cesenatico) e la <em>Gara a Squadre</em> fanno parte del Progetto Olimpiadi della Matematica dell'<strong><a href="https://umi.dm.unibo.it/">UMI – Unione Matematica Italiana</a></strong>, per conto del Ministero dell'Istruzione e del Merito — sito delle olimpiadi: <a href="https://olimpiadi.dm.unibo.it/">olimpiadi.dm.unibo.it</a>. Il <em>Kangourou della Matematica</em> è organizzato da <strong><a href="https://www.kangourou.it/">Kangourou Italia</a></strong> (Università degli Studi di Milano), parte dell'<em>Association Kangourou Sans Frontières</em>. I <em>Giochi d'Autunno</em> e i <em>Giochi Matematici</em> sono organizzati dal <strong><a href="https://giochimatematici.unibocconi.it/">Centro PRISTEM – Università Bocconi</a></strong>.</p>
      <p><strong>Competizioni internazionali.</strong> <a href="https://www.imo-official.org/">IMO – International Mathematical Olympiad</a>.</p>
      <p><strong>Altri paesi (enti organizzatori).</strong> Brasile — <em>OBM</em>, <a href="https://www.sbm.org.br/">SBM – Sociedade Brasileira de Matemática</a> (<a href="https://www.obm.org.br/">obm.org.br</a>); Regno Unito — <em>BMO</em>, <em>Senior Mathematical Challenge</em>, <a href="https://www.ukmt.org.uk/">UKMT – United Kingdom Mathematics Trust</a>; Giappone — <em>JMO / JJMO / JGMO / EGMO selection</em>, <a href="https://www.imojp.org/">数学オリンピック財団 – Japan Mathematical Olympiad Foundation</a>; India — <em>IOQM</em> a cura della <a href="https://www.mtai.org.in/">MTA(I) – Mathematics Teachers' Association (India)</a>, <em>RMO / INMO</em> a cura di <a href="https://olympiads.hbcse.tifr.res.in/">HBCSE–TIFR</a>; Cina — <em>CMO / CMC / CWMO / CGMO / CSMO / CTST</em>, <a href="https://www.cms.org.cn/">CMS – Chinese Mathematical Society</a>; Francia — <em>Coupe Animath / TFJM² / Olympiades de Première</em>, <a href="https://www.animath.fr/">Animath</a>, e <em>Concours Général des Lycées</em>, <a href="https://www.education.gouv.fr/">Ministère de l'Éducation nationale</a>; Stati Uniti — <em>Purple Comet! Math Meet</em> (gara a squadre online, <a href="https://purplecomet.org/">purplecomet.org</a>, Titu Andreescu e Jonathan Kane) e <em>ARML Team Round</em>, <a href="https://www.arml.com/">ARML – American Regions Mathematics League</a>, <em>HMMT Team Round</em>, <a href="https://www.hmmt.org/">HMMT – Harvard–MIT Mathematics Tournament</a>, e <em>PUMaC Team Round</em>, <a href="https://jason-shi-f9dm.squarespace.com/">PUMaC – Princeton University Mathematics Competition</a>; Gare internazionali a squadre — <em>Baltic Way</em> (edizione 2025 organizzata dall'<a href="https://www.lu.lv/">Università della Lettonia</a>, Riga) e <em>MEMO – Middle European Mathematical Olympiad</em>, gara a squadre (edizione 2025, <a href="https://www.memo2025.de/">memo2025.de</a>, Chemnitz); Polonia — <em>Olimpiada Matematyczna</em>, <a href="https://om.sem.edu.pl/">Komitet Główny Olimpiady Matematycznej</a> (Stowarzyszenie na rzecz Edukacji Matematycznej, già Polskie Towarzystwo Matematyczne).</p>
      <p>Se un ente desidera una citazione diversa o la rimozione dei propri materiali, lo aggiorneremo o rimuoveremo prontamente.</p>
    </div>
    <aside class="graph-promo">
      <a class="graph-promo-thumb" href="Clusters/" title="Apri il grafo della conoscenza">
        <img src="static/decor/hero-graph.webp" alt="Grafo della conoscenza — una rete di nodi" loading="lazy">
      </a>
      <div class="eyebrow">— Un grafo della conoscenza</div>
      <h2>Ogni quesito, un nodo di una rete che cresce.</h2>
      <p>Argomenti, metodi e abilità collegano i quesiti fra loro. Naviga il grafo locale di ogni pagina o filtra per più tag con la <a href="cerca">ricerca faceted</a>.</p>
      <div class="graph-promo-points">
        <div><strong>Testo bilingue</strong> — molti quesiti in italiano e inglese.</div>
        <div><strong>Fonte tracciabile</strong> — link al PDF originale dell'ente.</div>
        <div><strong>Ricerca combinata</strong> — gara, anno, livello, argomento, metodo, abilità.</div>
      </div>
      <a class="graph-promo-link" href="Clusters/">Apri il grafo →</a>
    </aside>
  </div>
</section>
`
  await fs.writeFile(path.join(CONTENT, "index.md"), home)

  // Faceted multi-tag search page (rendered client-side into #cerca)
  const cerca = `---
title: Ricerca per più tag
---

Seleziona uno o più tag per filtrare i ${quesiti.length} quesiti. Usa l'interruttore **TUTTI / QUALSIASI** per richiedere tutti i tag (intersezione) o almeno uno (unione).

<div id="cerca"></div>
`
  await fs.writeFile(path.join(CONTENT, "cerca.md"), cerca)

  // content/ is wiped at the start of main(). The statistics page is not in the
  // vault, so it must be rewritten here. The counts live in quartz/static/statistiche.json
  // and are filled by the client into #statistiche.
  const statistiche = `---
title: Statistiche
---

Conteggi sugli aggregatori già nel sito. Il filtro di paese, gara e anni sta nell'indirizzo, così il link si può condividere.

<div id="statistiche"></div>
`
  await fs.writeFile(path.join(CONTENT, "statistiche.md"), statistiche)
  await new Promise((res) =>
    execFile(
      "python3",
      [
        path.join(ROOT, "scripts", "build-statistiche.py"),
        "--subject",
        "mate",
        "--quesiti",
        STATIC_JSON,
        "--content",
        CONTENT,
        "--out",
        path.join(OUT, "quartz", "static", "statistiche.json"),
      ],
      (e, out, err) => {
        if (e) {
          const msg = (err || e.message || "").trim()
          // In CI un fallimento deve fermare la build: statistiche.json non resta quello vecchio
          // (7 e 15/12/2026: numpy mancante, pagina ferma a 19.007 quesiti).
          if (process.env.CI) {
            console.error("ERRORE: statistiche.json non rigenerato:", msg)
            process.exit(1)
          }
          console.warn("WARN: statistiche.json non rigenerato:", msg)
        }
        else if (out && out.trim()) console.log(out.trim())
        res()
      },
    ),
  )

  console.log(
    `copied ${written} notes, indexed ${quesiti.length} quesiti, merged ${mergedBlocks} translation siblings into ${merged} quesiti` +
      ` (skipped: ${sibStats.sameLang} same-lang, ${sibStats.dupes} duplicate-lang, ${sibStats.noLang} no-lang)`,
  )
  console.log(
    `translation back-links [[<translation_of>]] dropped: ${sibStats.backlinkLines} lone lines + ${sibStats.backlinkInline} after Answer: in ${sibStats.backlinkBlocks} siblings`,
  )
  // link/image repairs shared with the committed content (scripts/fix-content-links.mjs):
  // atom links -> gara#qNN, lower-case figure names, PDF -> Drive, dangling concepts.
  await new Promise((res, rej) =>
    execFile(
      process.execPath,
      [path.join(ROOT, "scripts", "fix-content-links.mjs")],
      { env: { ...process.env, GM_CONTENT: CONTENT } },
      (e, out) => (e ? rej(e) : (console.log(out.trim()), res())),
    ),
  )
  if (missingPdf.size) {
    console.log(`WARN: ${missingPdf.size} PDF links had no Drive mapping (kept as plain text):`)
    for (const p of [...missingPdf].sort().slice(0, 40)) console.log("  -", p)
  } else {
    console.log("all PDF links resolved to Drive")
  }
}
main()
