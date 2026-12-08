// Build step (deploy.yml, before `quartz build`): the numbers on the home page and in the
// footer are computed from the data, never written by hand (they said «18.900 quesiti»,
// «630 Gare», «17.800» while the site had 19.010 quesiti in 1.653 gare -- QA 8/12/2026).
// Source: quartz/static/quesiti.json (one entry per quesito, href "Quesiti/<gara>#qNN"),
// minus Dropbox conflict copies. Rewrites content/index.md in place and writes
// quartz/static/home-stats.json, read by SiteFooter.tsx. Idempotent.
import fs from "node:fs"
import path from "node:path"

const ROOT = process.env.HOME_STATS_ROOT || "."
const Q = path.join(ROOT, "quartz", "static", "quesiti.json")
const HOME = path.join(ROOT, "content", "index.md")
const OUT = path.join(ROOT, "quartz", "static", "home-stats.json")
const CONFLICT = /conflicted copy|copia in conflitto/i
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") // 19010 -> 19.010 (also 4 digits)

const q = JSON.parse(fs.readFileSync(Q, "utf8")).filter((x) => !CONFLICT.test(x.href || ""))
const gare = new Set(q.map((x) => String(x.href).split("#")[0]))
const count = new Map() // concept id (topic_/method_/skill_) -> quesiti
for (const x of q)
  for (const k of [...(x.topics || []), ...(x.methods || []), ...(x.skills || [])])
    count.set(k, (count.get(k) || 0) + 1)
const kinds = { topic: new Set(), method: new Set(), skill: new Set() }
for (const k of count.keys()) for (const p of Object.keys(kinds)) if (k.startsWith(p + "_")) kinds[p].add(k)

// macro-areas: the topics linked from each content/Clusters/<area>.md
const areas = {}
const CL = path.join(ROOT, "content", "Clusters")
if (fs.existsSync(CL))
  for (const f of fs.readdirSync(CL)) {
    if (!f.endsWith(".md")) continue
    const topics = new Set(fs.readFileSync(path.join(CL, f), "utf8").match(/topic_[a-z0-9_]+/g) || [])
    const n = q.filter((x) => (x.topics || []).some((t) => topics.has(t))).length
    areas[f.replace(/\.md$/, "")] = n
  }

const stats = {
  n_quesiti: q.length,
  n_gare: gare.size,
  n_argomenti: kinds.topic.size,
  n_metodi: kinds.method.size,
  n_abilita: kinds.skill.size,
  aree: areas,
}
fs.writeFileSync(OUT, JSON.stringify(stats) + "\n")

if (fs.existsSync(HOME)) {
  let s = fs.readFileSync(HOME, "utf8")
  // labels: the ones already on the home page win, then the concept page titles
  const homeLabels = new Map(
    [...s.matchAll(/<a class="class-row" href="(?:Topics|Methods|Skills)\/([a-z0-9_]+)"><span>([^<]*)<\/span>/g)].map((m) => [m[1], m[2]]),
  )
  const pageTitle = (id) => {
    for (const d of ["Topics", "Methods", "Skills"]) {
      const p = path.join(ROOT, "content", d, id + ".md")
      if (fs.existsSync(p)) {
        const m = fs.readFileSync(p, "utf8").match(/^title:\s*["']?(.+?)["']?\s*$/m)
        if (m) return m[1]
      }
    }
    return null
  }
  const labelOf = (id) => homeLabels.get(id) || pageTitle(id) || id
  const before = s
  s = s
    .replace(/(<strong>)[\d.]+( quesiti<\/strong>)/, `$1${fmt(stats.n_quesiti)}$2`)
    .replace(/(<span class="stat-n">)[\d.]+(<\/span><span class="stat-l">Quesiti<)/, `$1${fmt(stats.n_quesiti)}$2`)
    .replace(/(<span class="stat-n">)[\d.]+(<\/span><span class="stat-l">Gare<)/, `$1${fmt(stats.n_gare)}$2`)
    .replace(/(<span class="stat-n">)[\d.]+(<\/span><span class="stat-l">Argomenti<)/, `$1${fmt(stats.n_argomenti)}$2`)
    .replace(/(class-eyebrow">Argomenti · )\d+/, `$1${stats.n_argomenti}`)
    .replace(/(class-eyebrow">Metodi · )\d+/, `$1${stats.n_metodi}`)
    .replace(/(class-eyebrow">Abilità · )\d+/, `$1${stats.n_abilita}`)
    // per-concept columns: the 6 most frequent topics / methods / skills, by count
    .replace(
      /((?:[ \t]*<a class="class-row" href="(Topics|Methods|Skills)\/[a-z0-9_]+"><span>[^<]*<\/span><span class="class-n">[\d.]+<\/span><\/a>\n)+)/g,
      (block, _all, folder) => {
        const indent = block.match(/^[ \t]*/)[0]
        const shown = block.match(/<a class="class-row"[^\n]*/g).length
        const prefix = { Topics: "topic", Methods: "method", Skills: "skill" }[folder]
        const rows = [...kinds[prefix]].sort((x, y) => count.get(y) - count.get(x) || x.localeCompare(y)).slice(0, shown)
        return rows
          .map((id) => `${indent}<a class="class-row" href="${folder}/${id}"><span>${labelOf(id)}</span><span class="class-n">${fmt(count.get(id))}</span></a>\n`)
          .join("")
      },
    )
    // macro-area cards: href="Clusters/<slug>" … <span class="area-n">N</span>
    .replace(
      /(<a class="area-card" href="Clusters\/([^"]+)">[\s\S]*?<span class="area-n">)[\d.]+/g,
      (m, pre, slug) => {
        const key = Object.keys(areas).find(
          (a) => a.toLowerCase().replace(/ /g, "-") === decodeURIComponent(slug).toLowerCase(),
        )
        return key ? pre + fmt(areas[key]) : m
      },
    )
  if (s !== before) fs.writeFileSync(HOME, s)
}
console.log(
  `[home-stats] ${fmt(stats.n_quesiti)} quesiti, ${fmt(stats.n_gare)} gare, ` +
    `${stats.n_argomenti} argomenti, ${stats.n_metodi} metodi, ${stats.n_abilita} abilità; aree ${JSON.stringify(areas)}`,
)
