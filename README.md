# MacroPulse AI — version AUTOMATIQUE

Une fois installé, **le site se met à jour tout seul, toutes les heures**, sans que tu fasses rien :
prix des actions, chiffres macro (taux, inflation, PIB), actualités mondiales et nouvelles règles américaines.

## Comment ça marche
GitHub lance `scripts/update.mjs` chaque heure (gratuit). Le programme récupère les données, classe les actualités
(pays, type d'événement, gravité, impact par secteur) et écrit `data/latest.json`. Le site lit ce fichier toutes les 5 minutes.
Tes clés restent secrètes dans GitHub : elles ne sont jamais dans le site.

## Installation (une seule fois, environ 15 minutes)

### 1. Les clés gratuites
- **Finnhub** (obligatoire : prix + actualités) : https://finnhub.io/register
- **FRED** (macro américaine) : https://fredaccount.stlouisfed.org/apikeys
- **Alpha Vantage** (optionnel, prix de LVMH) : https://www.alphavantage.co/support/#api-key

### 2. Mettre le site sur GitHub
1. Crée un compte sur https://github.com puis un dépôt **public** nommé `macropulse` (New repository).
2. Clique **Add file → Upload files** et glisse tout le contenu de ce dossier (index.html, style.css, script.js, auto.js, classify.js, README.md, dossiers `data` et `scripts`).
3. Le dossier caché `.github` passe mal par le glisser-déposer. Fais plutôt : **Add file → Create new file**, tape comme nom
   `.github/workflows/update.yml` et colle le contenu du fichier `update.yml` de ce zip. Puis **Commit changes**.

### 3. Ajouter les clés
Dépôt → **Settings → Secrets and variables → Actions → New repository secret**. Crée :
`FINNHUB_KEY`, `FRED_KEY` et (optionnel) `ALPHAVANTAGE_KEY`.

### 4. Activer le site
Dépôt → **Settings → Pages** → Source : *Deploy from a branch* → branche `main`, dossier `/ (root)` → Save.
Ton site sera sur `https://TON-NOM.github.io/macropulse/` (compte 1 à 2 minutes).

### 5. Premier lancement
Onglet **Actions → Mise à jour MacroPulse → Run workflow**. Après 1 minute, recharge le site :
la pastille en haut passe de « ○ DÉMO » à « ● AUTO · maj HH:MM ». Ensuite c'est automatique, chaque heure.

## Ce qui est automatique
| Donnée | Source |
|---|---|
| Prix Apple, Tesla, NVIDIA, TSMC | Finnhub |
| Prix LVMH | Alpha Vantage (si clé) |
| Taux directeur, inflation, PIB des États-Unis | FRED |
| Taux de dépôt, inflation, PIB de la zone euro | BCE |
| Actualités mondiales | Finnhub (général + devises) |
| Nouvelles règles et lois américaines (export de puces, droits de douane, sanctions) | Federal Register |

## Ce qui reste manuel
- **Chine, Japon, Inde** : pas de source gratuite fiable en automatique. Modifie `data/manual.json` quand une banque centrale change ses taux.
- **Lois européennes et asiatiques** : non incluses pour l'instant.
- Titres en **anglais** (langue de la source). Le classement est automatique et peut se tromper. Pas de conseil financier.

## En cas de problème
Ouvre `data/latest.json` : le champ `log` indique pour chaque source `OK` ou `ERR` avec la raison.
Si une source est en `ERR`, les autres continuent et l'ancienne valeur est gardée. Envoie-moi ce log et je corrige.
Remarque : GitHub peut mettre en pause les tâches planifiées si le dépôt reste 60 jours sans activité. Si ça arrive, clique **Enable workflow** dans l'onglet Actions.
