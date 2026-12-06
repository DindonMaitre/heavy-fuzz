// Tests des réglages remplis à la main : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { goatcounterCode, activeLinks } from "../lib/settings.mjs";

const readJson = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), "utf8"));

test("GoatCounter : accepte le nom, l'adresse ou rien", () => {
  assert.equal(goatcounterCode(""), "");
  assert.equal(goatcounterCode(undefined), "");
  assert.equal(goatcounterCode("heavyfuzz"), "heavyfuzz");
  assert.equal(goatcounterCode(" HeavyFuzz.goatcounter.com "), "heavyfuzz");
  assert.equal(goatcounterCode("https://heavyfuzz.goatcounter.com/"), "heavyfuzz");
  assert.equal(goatcounterCode("https://heavyfuzz.goatcounter.com/count"), "heavyfuzz");
  assert.throws(() => goatcounterCode("heavy fuzz"));
});

test("liens : les boutons vides sont masqués, les adresses invalides refusées", () => {
  const links = activeLinks([
    { label: "Vide", url: "" },
    { label: "Playlist", url: " https://open.spotify.com/playlist/abc " },
    { label: "Agenda", url: "/agenda/" },
    { label: "Contact", url: "mailto:contact@heavyfuzz.be" },
  ]);
  assert.deepEqual(links.map((l) => l.url), ["https://open.spotify.com/playlist/abc", "/agenda/", "mailto:contact@heavyfuzz.be"]);
  assert.throws(() => activeLinks([{ label: "Merch", url: "heavyfuzz.bigcartel.com" }]), /Merch/);
  // adresses par langue
  assert.deepEqual(activeLinks([{ label: { fr: "Agenda" }, url: { fr: "/agenda/", en: " /en/gigs/ " } }])[0].url, { fr: "/agenda/", en: "/en/gigs/" });
  assert.equal(activeLinks([{ label: "Vide", url: { fr: "", en: "" } }]).length, 0);
  assert.throws(() => activeLinks([{ label: { fr: "Boutique" }, url: { fr: "https://shop.be", en: "shop.be" } }]), /Boutique/);
  assert.throws(() => activeLinks([{ label: "Merch", url: "http://heavyfuzz.bigcartel.com" }]), /Merch/);
});

test("data/site.json et data/links.json sont valides", () => {
  goatcounterCode(readJson("site").goatcounter);
  activeLinks(readJson("links").links);
});
