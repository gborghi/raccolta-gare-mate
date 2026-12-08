// Toglie dal sito le copie in conflitto di Dropbox («… conflicted copy …», «… copia in conflitto …»).
// Il preprocess le salta già (CONFLICT_RE in walk); questo passaggio pulisce il content/ committato e i
// JSON statici (quesiti.json, quesiti_kw.json) che le contenevano ancora. Idempotente: se non trova
// nulla non scrive niente. Decisione di Kepler 8/12/2026: nelle 13 copie con differenze vale l'originale.
// Uso: node scripts/drop-conflict-copies.mjs [contentDir=content] [staticDir=quartz/static]
import fs from "node:fs"
import path from "node:path"

const CONFLICT_RE = /conflicted copy|copia in conflitto/i
const CONTENT = path.resolve(process.argv[2] || "content")
const STATIC = path.resolve(process.argv[3] || "quartz/static")
const SPAN_RE = /<span class="atom-split" id="([^"]*)"/g

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (e.name.endsWith(".md")) out.push(p)
  }
  return out
}

let atoms = 0, pages = 0, files = 0
for (const p of walk(CONTENT)) {
  if (CONFLICT_RE.test(path.basename(p))) { fs.rmSync(p); files++; continue }
  const s = fs.readFileSync(p, "utf8")
  if (!CONFLICT_RE.test(s)) continue
  const spans = [...s.matchAll(SPAN_RE)]
  let out = "", last = 0, changed = false
  spans.forEach((m, i) => {
    if (!CONFLICT_RE.test(m[1])) return
    const end = i + 1 < spans.length ? spans[i + 1].index : s.length
    out += s.slice(last, m.index).replace(/\n+$/, "\n\n\n")
    last = end; atoms++; changed = true
  })
  if (changed) {
    out += s.slice(last)
    fs.writeFileSync(p, out.replace(/\n{4,}$/, "\n\n"))
    pages++
  }
}
for (const f of ["quesiti.json", "quesiti_kw.json"]) {
  const p = path.join(STATIC, f)
  if (!fs.existsSync(p)) continue
  const raw = fs.readFileSync(p, "utf8")
  if (!CONFLICT_RE.test(raw)) continue
  const j = JSON.parse(raw)
  const clean = Array.isArray(j)
    ? j.filter((x) => !CONFLICT_RE.test(x.href || ""))
    : Object.fromEntries(Object.entries(j).filter(([k]) => !CONFLICT_RE.test(k)))
  fs.writeFileSync(p, JSON.stringify(clean))
  console.log(`[drop-conflict-copies] ${f}: ${(Array.isArray(j) ? j.length : Object.keys(j).length) - (Array.isArray(clean) ? clean.length : Object.keys(clean).length)} voci tolte`)
}
console.log(`[drop-conflict-copies] ${atoms} quesiti tolti da ${pages} pagine, ${files} file`)
