/**
 * Translation check: every language has every file and key English has, the same
 * {placeholders}, valid YAML frontmatter with the same number of FAQs, and ASCII slugs.
 * Usage: bun scripts/check-i18n.ts [lang ...]   (default: every non-English language)
 */
import { Glob } from 'bun';
const LANGS = process.argv.slice(2).length ? process.argv.slice(2) : ['de', 'es', 'fr', 'pt', 'zh-tw'];
let bad = 0;
let lang = '';
const fail = (m: string) => { bad++; console.log(`✗ [${lang}] ${m}`); };
const tscOut = Bun.spawnSync(['bunx', 'tsc', '--noEmit', '-p', '.']).stdout.toString().split('\n');
for (lang of LANGS) {

// 1. missing files
for (const pat of ['src/i18n/*/en.ts', 'src/tools/*/strings/en.ts', 'src/tools/meta/en.ts', 'src/tools/*/content/en.md']) {
  for (const f of new Glob(pat).scanSync('.')) {
    const t = f.replace(/en\.(ts|md)$/, `${lang}.$1`);
    if (!(await Bun.file(t).exists())) fail('missing ' + t);
  }
}
for (const f of new Glob('src/content/legal/en/*.md').scanSync('.')) {
  const t = f.replace('/en/', `/${lang}/`);
  if (!(await Bun.file(t).exists())) fail('missing ' + t);
}

// 2. typecheck (only errors in this language's files)
const out = tscOut.filter((l) => l.includes(`/${lang}.ts`) || l.includes(`/${lang}/`));
for (const l of out) fail('tsc ' + l);

// 3. placeholders match English
const ph = (s: string) => [...s.matchAll(/\{[a-zA-Z]+\}/g)].map((m) => m[0]).sort().join(',');
const walk = (a: any, b: any, path: string) => {
  if (typeof a === 'string') {
    if (typeof b !== 'string') return fail(`${path}: not a string`);
    if (ph(a) !== ph(b)) fail(`${path}: placeholders ${ph(a)} vs ${ph(b)}`);
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return fail(`${path}: missing`);
    for (const k of Object.keys(a)) walk(a[k], b[k], `${path}.${k}`);
  }
};
for (const pat of ['src/i18n/*/en.ts', 'src/tools/*/strings/en.ts', 'src/tools/meta/en.ts']) {
  for (const f of new Glob(pat).scanSync('.')) {
    const t = f.replace(/en\.ts$/, `${lang}.ts`);
    if (!(await Bun.file(t).exists())) continue;
    try {
      const A = (await import(process.cwd() + '/' + f)).default;
      const B = (await import(process.cwd() + '/' + t)).default;
      walk(A, B, t);
    } catch (e) { fail(`${t}: import failed ${e}`); }
  }
}

// 4. frontmatter YAML parses and has same FAQ count
const fm = async (f: string) => {
  const txt = await Bun.file(f).text();
  const m = txt.match(/^---\n([\s\S]*?)\n---/);
  return m ? Bun.YAML.parse(m[1]) as any : null;
};
for (const pat of ['src/tools/*/content/en.md', 'src/content/legal/en/*.md']) {
  for (const f of new Glob(pat).scanSync('.')) {
    const t = pat.includes('legal') ? f.replace('/en/', `/${lang}/`) : f.replace(/en\.md$/, `${lang}.md`);
    if (!(await Bun.file(t).exists())) continue;
    try {
      const A = await fm(f), B = await fm(t);
      if (!B) { fail(`${t}: no frontmatter`); continue; }
      for (const k of Object.keys(A ?? {})) if (!(k in B)) fail(`${t}: frontmatter key ${k} missing`);
      if (Array.isArray(A?.faq) && (!Array.isArray(B.faq) || B.faq.length !== A.faq.length)) fail(`${t}: faq count differs`);
      for (const q of B.faq ?? []) if (typeof q.q !== 'string' || typeof q.a !== 'string') fail(`${t}: faq item not q/a strings`);
    } catch (e) { fail(`${t}: YAML error ${e}`); }
  }
}

// 5. slugs ascii
const meta = (await import(process.cwd() + `/src/tools/meta/${lang}.ts`).catch(() => ({ default: null }))).default;
if (meta) {
  const slugs = [...Object.values(meta.categories), ...Object.values(meta.tools).map((t: any) => t.slug)] as string[];
  for (const s of slugs) if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) fail(`slug not ascii-kebab: ${s}`);
  if (new Set(slugs).size !== slugs.length) fail('duplicate slugs');
}
}
console.log(bad ? `\n${bad} problem(s)` : `✓ ${LANGS.join(', ')} OK`);
process.exit(bad ? 1 : 0);
