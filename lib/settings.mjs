// Réglages remplis à la main (data/site.json, data/links.json) : nettoyage et vérification.

// Nom du compte GoatCounter à partir de ce qu'on a copié :
// « heavyfuzz », « heavyfuzz.goatcounter.com » ou « https://heavyfuzz.goatcounter.com/ » → « heavyfuzz ».
// Vide → "" (pas de statistiques). Valeur incompréhensible → erreur (la construction s'arrête).
export function goatcounterCode(value) {
  const v = String(value || "").trim().toLowerCase()
    .replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/\.goatcounter\.com$/, "");
  if (!v) return "";
  if (!/^[a-z0-9][a-z0-9-]*$/.test(v)) {
    throw new Error(`GoatCounter : « ${value} » n'est pas un nom de compte valide (exemple attendu : heavyfuzz)`);
  }
  return v;
}

// Boutons de la page d'accueil : garde ceux qui ont une adresse et vérifie qu'elle est utilisable.
// L'adresse est un texte ou {"fr", "en", "nl"}. Adresses acceptées : https://…, mailto:…, ou une page du site (/agenda/).
const VALID_URL = /^(https:\/\/[^\s]+\.[^\s]+|mailto:[^\s@]+@[^\s]+|\/[^\s]*)$/;
const clean = (u) => (u && typeof u === "object"
  ? Object.fromEntries(Object.entries(u).map(([k, v]) => [k, String(v || "").trim()]))
  : String(u || "").trim());
const values = (u) => (typeof u === "object" ? Object.values(u) : [u]);

export function activeLinks(links) {
  return links
    .map((l) => ({ ...l, url: clean(l.url) }))
    .filter((l) => values(l.url).some(Boolean))
    .map((l) => {
      for (const u of values(l.url)) {
        if (!VALID_URL.test(u)) {
          const name = typeof l.label === "object" ? l.label.fr : l.label;
          throw new Error(`data/links.json : l'adresse du bouton « ${name} » n'est pas valide (${u || "vide"}). ` +
            "Elle doit commencer par https://, mailto: ou /");
        }
      }
      return l;
    });
}
