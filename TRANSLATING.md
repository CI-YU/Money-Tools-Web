# Translating Money Tools

Every translatable text lives in **one file per language**. English (`en`) is the
reference; a new language copies the English file and translates it. TypeScript
checks that each language has exactly the same keys as English.

## Files for one language (`<lang>` = de, es, fr, pt, zh-tw)

| What | English reference | New file |
| --- | --- | --- |
| Site UI (header, footer, categories, home, legal page descriptions) | `src/i18n/ui/en.ts` | `src/i18n/ui/<lang>.ts` |
| Shared calculator words (Reset, Copy link, errors, year/month plurals) | `src/i18n/calc/en.ts` | `src/i18n/calc/<lang>.ts` |
| Tool titles, descriptions, **URL slugs**, category slugs | `src/tools/meta/en.ts` | `src/tools/meta/<lang>.ts` |
| Each tool's labels and messages (18 tools) | `src/tools/<tool>/strings/en.ts` | `src/tools/<tool>/strings/<lang>.ts` |
| Each tool's article + FAQ (18 tools) | `src/tools/<tool>/content/en.md` | `src/tools/<tool>/content/<lang>.md` |
| About / Privacy / Terms / Contact | `src/content/legal/en/*.md` | `src/content/legal/<lang>/*.md` |

Then set `enabled: true` for the language in `src/i18n/locales.ts`.

### File templates

Strings files are typed against English:

```ts
// src/tools/loan-payment/strings/de.ts
import type { LoanStrings } from '../i18n';

const de: LoanStrings = {
	amount: 'Kreditbetrag',
	// …every key from en.ts…
};

export default de;
```

The type names are the `export type …Strings` in each tool's `i18n.ts`. For the shared
files use `import type { UIStrings } from '../ui';`, `import type { CalcStrings } from '../calc';`
and `import type { LocaleMeta } from '../registry';` (from `src/tools/meta/`).

## Rules

- **Keep placeholders exactly**: `{amount}`, `{years}`, `{n}`, `{link}` … must stay, untranslated, in every string that has them. Their order in the sentence may change.
- **Keep every key**, including arrays (`defaultNames`) and nested objects (`frequencies`, `periods`, `categories`, `legalDescriptions`, `duration`).
- **Plurals** (`duration` in calc strings) use `Intl.PluralRules` categories: provide `one` and `other` (French: `one` also covers 0 and 1).
- **Slugs** (`meta/<lang>.ts`): lowercase ASCII, hyphens, no accents, translated for search (`zinseszinsrechner`, `calculadora-interes-compuesto`). Unique within a category.
- **Markdown frontmatter** (`intro`, `faq`): YAML. Never put `: ` (colon + space) inside an unquoted value; rephrase or wrap the value in double quotes.
- **Numbers in articles stay the same** (they come from the calculator), but write them in the language's format and currency: German/French/Spanish use € with local separators (`10.000 €`, `10 000 €`), Portuguese (Brazil) uses `R$ 10.000`. Percentages: `6,5 %` (de, fr), `6,5 %` (es), `6,5%` (pt).
- **Natural, native tone** — localise, don't translate word for word. Where an English article mentions a US/UK-only thing (401(k), ISA, US sales tax), keep the point but mention local equivalents where obvious (e.g. Riester/ETF-Sparplan, PEA/assurance-vie, PPR, Tesouro Direto) without inventing facts.
- **Legal pages**: translate faithfully; keep links.
- **Brand name** "Money Tools" stays in English.
- **zh-tw (Traditional Chinese, Taiwan)** uses NT$, whose numbers are about 30× dollar amounts. Money fields multiply the shared example amounts by `AMOUNT_SCALE` (`src/lib/currency.ts`), so article numbers are the English ones × 30, unless a calculator sets Taiwan defaults (`tw` / `exact` in its Calculator.astro) — then the article uses those. Slugs stay the English ones.
