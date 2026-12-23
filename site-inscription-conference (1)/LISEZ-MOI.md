# Site d'inscription – Conférence du 02 janvier 2027

Le site est une seule page (`index.html` + le dossier `assets/`). Les inscriptions arrivent dans une feuille Google Sheets.

## Étape 1 – Créer la feuille qui reçoit les inscriptions (5 min)

1. Ouvrez Google Sheets et créez une feuille vide, nommée par exemple « Inscriptions conférence 02-01-2027 ».
2. Menu **Extensions > Apps Script**.
3. Effacez le code affiché, collez tout le contenu de `google-apps-script.gs`, puis cliquez sur l'icône **Enregistrer**.
4. Cliquez sur **Déployer > Nouveau déploiement**.
   - Type : **Application Web**
   - Exécuter en tant que : **Moi**
   - Qui peut accéder : **Tout le monde**
5. Cliquez sur **Déployer**, puis autorisez l'accès avec votre compte Google (cliquez « Paramètres avancés » puis « Accéder au projet » si Google affiche un avertissement : c'est votre propre script).
6. Copiez l'**URL de l'application Web** (elle se termine par `/exec`).

## Étape 2 – Relier le site à la feuille (déjà fait)

Ouvrez `index.html`, cherchez cette ligne vers la fin du fichier :

```
const SCRIPT_URL = "";
```

et collez l'URL entre les guillemets :

```
const SCRIPT_URL = "https://script.google.com/macros/s/XXXXXXXX/exec";
```

## Étape 3 – Mettre le site en ligne

**Vercel**
1. Créez un compte sur vercel.com.
2. Cliquez **Add New > Project**, puis glissez-déposez le dossier du site (ou passez par un dépôt GitHub).
3. Laissez « Framework Preset : Other », sans commande de build. Cliquez **Deploy**.

**Cloudflare Pages**
1. Créez un compte sur dash.cloudflare.com.
2. **Workers & Pages > Create > Pages > Upload assets**.
3. Donnez un nom au projet, glissez-déposez le dossier du site, puis **Deploy site**.

Vous obtenez un lien du type `https://nom-du-projet.vercel.app` ou `https://nom-du-projet.pages.dev` à partager sur WhatsApp et les réseaux.

## Étape 4 – Tester

Faites une inscription test depuis votre téléphone : une nouvelle ligne doit apparaître dans la feuille, onglet « Inscriptions ». Supprimez ensuite la ligne de test.

## Bon à savoir

- Si vous modifiez le script Google plus tard, refaites **Déployer > Gérer les déploiements > Modifier > Nouvelle version**, sinon l'ancienne version reste active.
- Pour fermer les inscriptions quand les places sont pleines, remplacez le bouton par un message, ou désactivez le déploiement du script.
- Les informations des participants sont personnelles : ne partagez la feuille qu'avec l'équipe d'organisation.
