#!/usr/bin/env node
/**
 * Create English placeholder pages for German docs and blog posts that have no English version yet.
 * Runs locally, no AI, no credentials, no dependencies.
 *
 *   npm run create-en              create missing English pages
 *   npm run create-en -- --dry-run only list what would be created
 *
 * For each file in docs/ (or blog/) without a counterpart in
 * i18n/en/docusaurus-plugin-content-docs/current/ (or i18n/en/docusaurus-plugin-content-blog/),
 * the German file is copied there with a TODO comment below the frontmatter. Translate the text and remove the comment.
 *
 * Existing English files are never changed. The script also reports
 *   - English pages whose German page no longer exists
 *   - German pages committed after their English page (they may need an update)
 *   - English pages that still contain the TODO comment
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
/** German source folder and English target folder, relative to ROOT. */
const SECTIONS = [
  { de: "docs", en: "i18n/en/docusaurus-plugin-content-docs/current" },
  { de: "blog", en: "i18n/en/docusaurus-plugin-content-blog" },
];
const TODO_MARK = "TODO: translate";
const DRY_RUN = process.argv.includes("--dry-run");

/** All .md/.mdx files below dir, as paths relative to dir with forward slashes. */
function listDocs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { recursive: true })
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => f.split(path.sep).join("/"))
    .sort();
}

/** Insert the TODO comment after the frontmatter (or at the top if there is none). */
function addTodo(content, source) {
  const isMdx = source.endsWith(".mdx");
  const note = isMdx
    ? `{/* ${TODO_MARK}: copied from ${source}. Translate the text, then remove this comment. */}`
    : `<!-- ${TODO_MARK}: copied from ${source}. Translate the text, then remove this comment. -->`;
  const fm = content.match(/^---\n[\s\S]*?\n---\n/);
  return fm ? `${fm[0]}\n${note}\n${content.slice(fm[0].length)}` : `${note}\n\n${content}`;
}

/** Unix time of the last commit touching a file, or null if untracked / no git. */
function lastCommitTime(file) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%ct", "--", file], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out ? Number(out) : null;
  } catch {
    return null;
  }
}

const missing = [];
const orphans = [];
const outdated = [];
const untranslated = [];
let newFolder = false;

for (const { de: deRel, en: enRel } of SECTIONS) {
  const DE_DIR = path.join(ROOT, deRel);
  const EN_DIR = path.join(ROOT, enRel);
  const deFiles = listDocs(DE_DIR);
  const enFiles = listDocs(EN_DIR);

  // 1. Create missing English pages
  for (const file of deFiles.filter((f) => !enFiles.includes(f))) {
    const target = path.join(EN_DIR, file);
    missing.push(file);
    console.log(`${DRY_RUN ? "would create" : "created"}  ${path.relative(ROOT, target)}`);
    if (deRel === "docs" && !enFiles.some((e) => path.dirname(e) === path.dirname(file))) newFolder = true;
    if (!DRY_RUN) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      const content = fs.readFileSync(path.join(DE_DIR, file), "utf8");
      fs.writeFileSync(target, addTodo(content, `${deRel}/${file}`));
    }
  }

  // 2. Reports (nothing is changed)
  for (const f of enFiles.filter((f) => !deFiles.includes(f))) orphans.push(`${enRel}/${f}`);
  for (const f of deFiles) {
    if (!enFiles.includes(f)) continue;
    const de = lastCommitTime(`${deRel}/${f}`);
    const en = lastCommitTime(`${enRel}/${f}`);
    if (de && en && de > en) outdated.push(`${deRel}/${f}`);
  }
  for (const f of DRY_RUN ? enFiles : listDocs(EN_DIR)) {
    if (fs.readFileSync(path.join(EN_DIR, f), "utf8").includes(TODO_MARK)) untranslated.push(`${enRel}/${f}`);
  }
}
if (missing.length === 0) console.log("No missing English pages.");

const report = (title, files) => {
  if (!files.length) return;
  console.log(`\n${title}`);
  for (const f of files) console.log(`  ${f}`);
};
report("English pages without a German page (delete them if no longer needed):", orphans);
report("German pages committed after their English page (check if the English page needs an update):", outdated);
report("English pages still marked as untranslated:", untranslated);

if (newFolder) {
  console.log(
    "\nA new folder was added. Translate its sidebar label in\n" +
      "  i18n/en/docusaurus-plugin-content-docs/current.json\n" +
      "after running: npm run write-translations -- --locale en",
  );
}
