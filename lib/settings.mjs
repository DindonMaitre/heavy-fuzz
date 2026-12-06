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
// Adresses acceptées : https://…, mailto:…, ou une page du site (/agenda/).
export function activeLinks(links) {
  return links
    .map((l) => ({ ...l, url: String(l.url || "").trim() }))
    .filter((l) => l.url)
    .map((l) => {
      if (!/^(https:\/\/[^\s]+\.[^\s]+|mailto:[^\s@]+@[^\s]+|\/[^\s]*)$/.test(l.url)) {
        throw new Error(`data/links.json : l'adresse du bouton « ${l.label} » n'est pas valide (${l.url}). ` +
          "Elle doit commencer par https://, mailto: ou /");
      }
      return l;
    });
}
