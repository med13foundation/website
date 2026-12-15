import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { RESEARCH_UPDATES_PATH } from "@shared/route-metadata";
import i18n from "../client/src/i18n";
import en from "../client/src/i18n/locales/en.json";
import es from "../client/src/i18n/locales/es.json";
import Autoresearch from "../client/src/pages/Autoresearch";

// Check both resources directly: i18next would silently fall back to English
// for a missing Spanish label, so a successful render alone is not sufficient.
function leafKeys(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") {
    assert.ok(value.trim(), prefix);
    return [prefix];
  }
  assert.ok(value && typeof value === "object", prefix);
  return Object.entries(value).flatMap(([key, child]) => leafKeys(child, prefix + "." + key)).sort();
}
assert.deepEqual(leafKeys(es.autoresearchPage), leafKeys(en.autoresearchPage));
assert.doesNotMatch(es.sciencePage.projects.dismech.link, /en inglés/);
assert.doesNotMatch(es.sciencePage.dismechResearchLink, /en inglés/);
assert.doesNotMatch(es.nav.autoresearch, /en inglés/);

const visit = () => renderToStaticMarkup(
  <Router ssrPath={RESEARCH_UPDATES_PATH}><Autoresearch /></Router>,
);
const escapeText = (text: string) => renderToStaticMarkup(<span>{text}</span>).slice(6, -7);

for (const locale of ["en", "es", "en"] as const) {
  await i18n.changeLanguage(locale);
  const { autoresearchPage: page, sciencePage, language } = locale === "es" ? es : en;
  const html = visit();
  const main = html.split("<main>")[1].split("</main>")[0];
  const report = page.decemberReport;
  assert.equal((html.match(/data-testid="select-language"/g) ?? []).length, 1);
  assert.ok(html.includes(`aria-label="${language.select}"`));
  assert.doesNotMatch(main, /[?&]lang=|aria-pressed=|<select|role="combobox"|<button|autoresearchPage\.|\{\{/);
  assert.ok(main.includes(page.title));
  assert.ok(main.indexOf(sciencePage.dismechTitle) >= 0);
  assert.ok(main.indexOf(sciencePage.dismechTitle) < main.indexOf(report.title));
  assert.ok(main.indexOf(report.title) < main.indexOf(escapeText(page.questionsTitle)));
  assert.ok(main.includes(locale === "es" ? "15 de diciembre de 2026" : "December 15, 2026"));
  assert.ok(main.includes(locale === "es" ? "7 de diciembre de 2026" : "December 7, 2026"));
  for (const { question, answer, sources } of Object.values(page.questions)) {
    for (const text of [question, answer, ...Object.values(sources)]) {
      assert.ok(main.includes(escapeText(text)), text);
    }
  }
  for (const { title, body, studies } of Object.values(report.highlights)) {
    for (const text of [title, body, ...studies]) assert.ok(main.includes(escapeText(text)), text);
  }
  const ids = [...main.matchAll(/href="https:\/\/github\.com\/monarch-initiative\/dismech\/pull\/(\d+)"/g)].map(m => m[1]);
  assert.equal(ids.length, 31);
  assert.equal(new Set(ids).size, 31);
  assert.deepEqual(ids.sort(), Object.keys(report.contributions).sort());
  for (const label of Object.values(report.contributions)) assert.ok(main.includes(escapeText(label)), label);
  for (const [key, size] of [["med13", 25], ["related", 4], ["technical", 2]] as const) {
    assert.ok(main.includes(`${report.groups[key]} (${size})`));
  }
  console.log(`PASS ${locale}: one site selector, localized report, questions, sources and 31 contributions`);
}
