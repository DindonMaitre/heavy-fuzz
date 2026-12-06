# Mise en ligne du site Heavy Fuzz

Guide technique, à suivre dans l'ordre. Compter environ **1 heure**, plus le délai d'activation du domaine (de quelques minutes à 24 h).

Le principe :

```
Google Agenda ──(toutes les 6 h)──▶ GitHub (construit le site) ──▶ GitHub Pages (héberge, gratuit)
                                                                        ▲
                                         heavyfuzz.be (OVH) ────────────┘  (le domaine pointe vers GitHub)
```

OVH ne sert **que** pour le nom de domaine (et la redirection e-mail). Pas besoin d'hébergement OVH.

---

## 1. Mettre le code sur GitHub (≈ 10 min)

1. Connecte-toi sur <https://github.com> (compte `DindonMaitre`).
2. En haut à droite : **+** → **New repository**.
   - *Repository name* : `heavy-fuzz`
   - **Public** (obligatoire pour GitHub Pages gratuit ; le code ne contient rien de secret)
   - Ne coche **rien** d'autre (pas de README, pas de .gitignore, pas de licence).
   - **Create repository**.
3. Envoie le code (dans un terminal ouvert dans le dossier `Website`) :

   ```bash
   git remote add origin https://github.com/DindonMaitre/heavy-fuzz.git
   git push -u origin main
   ```

   La première fois, une fenêtre de connexion GitHub s'ouvre : connecte-toi.

## 2. Activer GitHub Pages (≈ 5 min)

1. Sur la page du dépôt : **Settings** → **Pages** (menu de gauche).
2. *Build and deployment* → *Source* : choisis **GitHub Actions**.
3. Onglet **Actions** (en haut) → workflow **« Mise à jour du site »** → bouton **Run workflow** → **Run workflow**.
4. Attends ~2 minutes que les deux pastilles deviennent vertes ✅.
5. Le site est en ligne sur **<https://dindonmaitre.github.io/heavy-fuzz/>** 🎉

> Si une pastille est rouge ❌ : clique dessus pour lire l'erreur (et envoie-la-moi).

## 3. Acheter le domaine chez OVH (≈ 15 min)

1. Sur <https://www.ovhcloud.com/fr-be/domains/>, cherche `heavyfuzz.be` et ajoute-le au panier.
2. **Options** : aucune n'est nécessaire.
   - Refuse l'hébergement web, le « DNS anycast », etc.
   - **Garde** le DNS OVH (gratuit, inclus).
3. Titulaire du domaine : idéalement **l'ASBL** (Heavy Fuzz ASBL, BE 1017.394.297), pas une personne, pour que le domaine reste à l'asso si l'équipe change.
4. Paie et attends l'e-mail de confirmation « domaine actif ».

## 4. Faire pointer le domaine vers GitHub (≈ 15 min)

### 4a. Prouver à GitHub que le domaine est à toi (recommandé, protège contre le piratage du domaine)

1. GitHub : clique sur ta photo (en haut à droite) → **Settings** → **Pages** (menu de gauche, section *Code, planning…*) → **Add a domain** → `heavyfuzz.be` → **Add domain**.
2. GitHub affiche un enregistrement **TXT** du genre `_github-pages-challenge-DindonMaitre` avec une valeur. Garde la page ouverte.

### 4b. Zone DNS chez OVH

Espace client OVH → **Web Cloud** → **Noms de domaine** → `heavyfuzz.be` → onglet **Zone DNS**.

1. **Supprime** les enregistrements **A** et **AAAA** existants pour `heavyfuzz.be` et `www.heavyfuzz.be` (ils pointent vers la page « parking » d'OVH). **Ne touche pas** aux enregistrements **MX**, **NS** et **SPF/TXT** liés au mail.
2. **Ajoute** (bouton *Ajouter une entrée*) :

| Type | Sous-domaine | Cible |
|---|---|---|
| A | *(vide)* | `185.199.108.153` |
| A | *(vide)* | `185.199.109.153` |
| A | *(vide)* | `185.199.110.153` |
| A | *(vide)* | `185.199.111.153` |
| AAAA | *(vide)* | `2606:50c0:8000::153` |
| AAAA | *(vide)* | `2606:50c0:8001::153` |
| AAAA | *(vide)* | `2606:50c0:8002::153` |
| AAAA | *(vide)* | `2606:50c0:8003::153` |
| CNAME | `www` | `dindonmaitre.github.io.` *(avec le point final)* |
| TXT | `_github-pages-challenge-DindonMaitre` | *(la valeur donnée par GitHub à l'étape 4a)* |

3. Retourne sur la page GitHub de l'étape 4a → **Verify** (si ça échoue, réessaie plus tard : le DNS peut mettre jusqu'à quelques heures).

### 4c. Brancher le domaine sur le site

1. Dépôt `heavy-fuzz` → **Settings** → **Pages** → *Custom domain* : `heavyfuzz.be` → **Save**.
2. Attends que le test DNS passe au vert, puis coche **Enforce HTTPS** (la case peut rester grisée jusqu'à ~1 h, le temps que le certificat soit créé).
3. Relance une mise à jour : **Actions** → **Mise à jour du site** → **Run workflow**. Le site recalcule automatiquement ses adresses pour `https://heavyfuzz.be`.

Vérifie : <https://heavyfuzz.be>, <https://www.heavyfuzz.be> (doit rediriger), <https://heavyfuzz.be/next/>.

## 5. Adresse e-mail contact@heavyfuzz.be (optionnel, ≈ 5 min)

OVH → `heavyfuzz.be` → onglet **E-mails** → **Redirections** → **Ajouter une redirection** :
de `contact@heavyfuzz.be` vers `contact.heavyfuzz@gmail.com`.

Puis remplace `contact.heavyfuzz@gmail.com` par `contact@heavyfuzz.be` dans `data/site.json` et `data/links.json`.

## 6. Google Agenda (quand l'asso a validé le site, ≈ 20 min)

Une fois branché, il suffit d'ajouter un événement dans l'agenda pour qu'il apparaisse sur le site (au plus tard 6 h après, ou tout de suite avec **Run workflow**). Les concerts déjà écrits dans `data/events.manual.json` restent affichés ; si un concert existe aux deux endroits (même date + même tête d'affiche), les champs remplis dans le fichier manuel ont la priorité.

### 6a. Créer l'agenda

Idéalement avec le compte Google **de l'asso** (`contact.heavyfuzz@gmail.com`), pour que l'agenda ne dépende pas d'une seule personne.

1. Sur <https://calendar.google.com>, dans la colonne de gauche : **Autres agendas** → **+** → **Créer un agenda**.
2. Nom : `Heavy Fuzz – Concerts`, fuseau horaire : **(GMT+01:00) Heure d'Europe centrale – Bruxelles** → **Créer un agenda**.
3. Pour que les autres membres puissent ajouter des concerts : dans les paramètres de l'agenda → **Partager avec des personnes ou des groupes spécifiques** → **Ajouter des personnes** → droit **Apporter des modifications aux événements**.

L'agenda peut rester **privé** : pas besoin de cocher « Rendre disponible publiquement ». Le site publie lui-même son propre agenda auquel le public peut s'abonner (`/agenda/#abonnement`).

### 6b. Copier l'adresse iCal

1. Agenda `Heavy Fuzz – Concerts` → **⋮** → **Paramètres et partage**.
2. Descends jusqu'à **Intégrer l'agenda** → copie l'**Adresse secrète au format iCal** (elle se termine par `/basic.ics`).

> ⚠️ Cette adresse donne accès à tout l'agenda : ne la colle nulle part ailleurs que dans GitHub (étape suivante). Si elle fuite, clique sur **Réinitialiser** à côté, puis remplace le secret GitHub par la nouvelle adresse.

*(Si l'asso préfère un agenda public, l'**Adresse publique au format iCal** fonctionne aussi, à condition d'avoir coché « Rendre disponible publiquement ».)*

### 6c. Donner l'adresse à GitHub

1. Dépôt `heavy-fuzz` → **Settings** → **Secrets and variables** → **Actions** → onglet **Secrets** → **New repository secret**.
2. *Name* : `ICAL_URL` — *Secret* : l'adresse copiée à l'étape 6b → **Add secret**.
3. **Actions** → **Mise à jour du site** → **Run workflow**.
4. Ouvre le « run » qui vient de démarrer : en bas de la page, un tableau **« 🎸 N concert(s) lus dans Google Agenda »** liste ce qui a été lu (date, lieu, affiche, billetterie) et ce qu'il faut vérifier.

> Si la pastille devient rouge à l'étape « Synchroniser le Google Agenda », l'adresse est sans doute mal copiée. Rien n'est cassé : l'ancienne version du site reste en ligne.

### 6d. Comment remplir un concert dans l'agenda

| Dans Google Agenda | Sur le site |
|---|---|
| **Titre** : `Mr. Bison + Acid Talk` | tête d'affiche = `Mr. Bison`, line-up = les deux groupes |
| Titre précédé de `[COMPLET]`, `[ANNULÉ]` ou `[REPORTÉ]` | bandeau de statut sur le concert |
| **Date et heure** | date et heure de début (heure belge) ; heure de fin si elle est indiquée |
| **Lieu** : `Le Belvédère` | reconnu automatiquement s'il figure dans `data/venues.json` (Belvédère, The Creed) ; sinon l'adresse est affichée telle quelle |
| **Pièce jointe** (trombone) : l'affiche en JPG/PNG depuis Google Drive | affiche du concert ; le fichier Drive doit être partagé en **« Tous les utilisateurs disposant du lien »** |
| **Description** : une info par ligne, sous la forme `Champ: valeur` | voir ci-dessous |

Exemple de description :

```
Portes: 19h30
Prix: Prévente 13€, Sur place 15€
Billetterie: https://www.billetweb.fr/...
Pour les fans de: Kyuss, Colour Haze
Accroche: Heavy Fuzz Goes Psych!
Description: Le trio grec revient à Namur...
Description EN: The Greek trio is back in Namur...
Description NL: Het Griekse trio is terug in Namen...
```

Champs reconnus (majuscules et accents sans importance) : `Line-up`, `Portes`, `Prix` (`gratuit` et `prix libre` sont compris), `Billetterie`, `Affiche` (lien, si pas de pièce jointe), `Statut`, `Partenaires`, `Accroche`, `Pour les fans de`, `Note`, `Description`, `Description EN`, `Description NL`. Sans champ `Description`, les lignes écrites librement (sans `Champ:`) servent de texte de présentation en français.

Les événements datés d'avant le 1er décembre 2024 sont ignorés.

## 7. Statistiques de visite GoatCounter (optionnel, ≈ 5 min)

GoatCounter compte les visites sans cookies ni données personnelles : pas besoin de bandeau cookies.
C'est gratuit pour un site associatif.

1. Crée un compte sur <https://www.goatcounter.com/signup>. Le champ **Code** donne l'adresse du tableau de bord :
   `heavyfuzz` → `https://heavyfuzz.goatcounter.com`.
2. Sur GitHub : **Settings** → **Secrets and variables** → **Actions** → onglet **Variables** → **New repository variable** :
   nom `GOATCOUNTER`, valeur `heavyfuzz` (le code choisi à l'étape 1).
3. Relance une mise à jour : **Actions** → **Mise à jour du site** → **Run workflow**.

Les visites apparaissent ensuite sur `https://heavyfuzz.goatcounter.com`. La page « À propos » mentionne
automatiquement les statistiques. Pour les couper, supprime la variable et relance une mise à jour.

## 8. Boutons newsletter, boutique merch et playlist

Ces trois boutons de la page d'accueil restent cachés tant que leur adresse est vide.
Pour les afficher, ouvre `data/links.json` sur GitHub (icône crayon ✏️) et colle l'adresse entre les guillemets de `"url": ""` :

| Bouton | Adresse à coller | Exemple |
|---|---|---|
| Newsletter | page d'inscription (Brevo, Mailchimp, Substack…) | `https://…` |
| Boutique merch | page de la boutique (Big Cartel, Shopify, Bandcamp…) | `https://heavyfuzz.bigcartel.com` |
| Playlist Spotify | Spotify : playlist → **⋯** → **Partager** → **Copier le lien** (ou lien YouTube) | `https://open.spotify.com/playlist/…` |
| Playlist Qobuz | Qobuz : playlist → **Rendre publique** → **Partager** → **Copier le lien** | `https://open.qobuz.com/playlist/…` |

Enregistre (**Commit changes**) : le site se met à jour tout seul en quelques minutes.
Une adresse doit commencer par `https://` ; sinon la mise à jour s'arrête et l'onglet **Actions** indique quel bouton corriger.

---

## Aide-mémoire

| Action | Comment |
|---|---|
| Prévisualiser sur son ordinateur | `npm install` (une fois) puis `npm start` → <http://localhost:8080> |
| Forcer une mise à jour du site | GitHub → **Actions** → **Mise à jour du site** → **Run workflow** |
| Tester le parseur | `npm test` |
| Régénérer les logos | `npm run logo` |

**Réglages du dépôt** (Settings → Secrets and variables → Actions) :

| Nom | Où | Valeur | Obligatoire |
|---|---|---|---|
| `ICAL_URL` | onglet *Secrets* (ou *Variables* pour une adresse publique) | adresse iCal du Google Agenda (étape 6) | non (sinon seul `events.manual.json` est utilisé) |
| `SITE_URL` | onglet *Variables* | `https://heavyfuzz.be` | non (détectée automatiquement) |
| `GOATCOUNTER` | onglet *Variables* | code du compte GoatCounter, ex. `heavyfuzz` (étape 7) | non (sinon pas de statistiques) |
