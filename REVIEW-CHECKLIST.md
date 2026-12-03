# Native-speaker review checklist

The German, Spanish, French and Portuguese versions were machine-translated and then checked
automatically (every key present, placeholders intact, valid frontmatter). Legal and tax figures
were checked against official sources (listed below). What has **not** been checked is whether
the text reads naturally to a native speaker. This list is for that review.

Give the reviewer the live site (`https://money.ci-yu.top/<lang>/`) and the files for their language.
Ask for edits directly in the files, or as comments with the page URL and the sentence.

## Where the text lives (per language `<lang>`)

| What | File |
| --- | --- |
| Header, footer, home page, category pages | `src/i18n/ui/<lang>.ts` |
| Buttons and messages shared by all calculators | `src/i18n/calc/<lang>.ts` |
| Tool names, page titles, descriptions, URLs | `src/tools/meta/<lang>.ts` |
| Labels and results text of each tool | `src/tools/<tool>/strings/<lang>.ts` |
| Article and FAQ under each tool | `src/tools/<tool>/content/<lang>.md` |
| About, Privacy, Terms, Contact | `src/content/legal/<lang>/*.md` |

Do not change anything in `{curly braces}` — those are filled in by the calculator.

## What to look for (priority order)

1. **Page titles and descriptions** (`meta/<lang>.ts`). These are what people see in Google. Would you click it? Is it the term people actually search for (e.g. *Zinseszinsrechner*, *simulateur de prêt*)?
2. **The result sentences** (`summary…` keys in each `strings/<lang>.ts`). Read them on the live page with real numbers. Do they read naturally?
3. **Labels and hints** on the calculators. Is each one the usual term in your country (e.g. *TAEG*, *Sollzins*, *CET*, *TAE*)?
4. **Articles and FAQs.** Tone (we use informal *du* in German, *tú* in Spanish, *vous* in French, *você* in Portuguese), and anything that sounds translated.
5. **URLs** (`slug` in `meta/<lang>.ts`). Only change these before launch or with a redirect — they are already indexed.

## Facts already checked against official sources

| Language | Statement | Source |
| --- | --- | --- |
| fr | Early-repayment penalty (IRA) capped at the lower of 6 months' interest or 3% of the capital still owed | Légifrance, Code de la consommation L313-47 / R313-25 |
| fr | Borrowing limit 35% of income (insurance included), 25-year maximum term | HCSF decision D-HCSF-2021-7 (economie.gouv.fr) |
| fr | E-invoicing: all firms must receive from 1 Sep 2026; SMEs/micro must issue from 1 Sep 2027 | impots.gouv.fr |
| de | Penalty-free extra repayments usually 5%, sometimes up to 10% a year of the original loan | Verbraucherzentrale |
| de | Consumer instalment loans: early-repayment compensation max 1% (0.5% under one year left) | BGB § 502 |
| de | Fixed-rate loan can be cancelled after 10 years with 6 months' notice | BGB § 489 |
| de | E-invoices: receiving required since 2025; issuing from 2027 (2028 if prior-year turnover ≤ €800,000) | Bundesfinanzministerium FAQ |
| es | Mortgage early-repayment caps: variable 0.15% (5 yrs) or 0.25% (3 yrs); fixed 2% (10 yrs) then 1.5% | Ley 5/2019 (BOE) |
| pt | Portugal early-repayment fee: max 0.5% (variable) / 2% (fixed) of the amount repaid | Banco de Portugal |
| pt | Portugal VAT small-business exemption: turnover up to €15,000 | CIVA art. 53.º (Portal das Finanças) |
| pt | Brazil inflation target 3% (±1.5 p.p.) | Banco Central do Brasil |
| pt | Brazil tax reform: CBS charged from 2027, transition complete in 2033 | Ministério da Fazenda |
| pt | Caixa: mortgage instalment max 30% of gross family income | caixa.gov.br |

If a reviewer believes one of these is wrong or out of date, ask for the source link.

## Not yet verified (general statements, no figures)

- es: Spanish *autónomos* generally charge IVA (no small-business threshold mentioned).
- pt: Brazilian consumer code right to early repayment with pro-rata interest reduction (CDC).
- pt: Portability of credit is regulated by the Banco Central.
- fr: Notary fees "often 7–8% for existing homes".
- de: Buying costs in Germany "often over 10%" (Grunderwerbsteuer, notary, broker).
