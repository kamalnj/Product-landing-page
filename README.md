# Landing page coffrets parfum (React + Vite) — commandes vers Google Sheets + email

## 1. Google Sheets + Apps Script (réception des commandes)
1. Créez un Google Sheet vide (ex. "Commandes coffrets").
2. Menu **Extensions > Apps Script**. Supprimez le code, collez le contenu de `google-apps-script/Code.gs`.
3. Remplacez `OWNER_EMAIL` par votre email. Enregistrez.
4. **Déployer > Nouveau déploiement > type "Application Web"**
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
5. Autorisez les permissions (Sheets + envoi d'email), puis copiez l'URL qui finit par `/exec`.
6. Collez cette URL dans `src/config.js` (`SCRIPT_URL`).

> Si vous modifiez le script plus tard : Déployer > Gérer les déploiements > Modifier > Nouvelle version.

## 2. Lancer le site
```bash
npm install
npm run dev      # test local
npm run build    # dossier dist/ à héberger
```
Hébergement gratuit possible : Netlify, Vercel ou Cloudflare Pages (glissez le dossier `dist`).

## 3. Personnalisation
- Prix, noms, textes courts : `src/config.js`
- Couleurs de chaque coffret : `.theme-*` dans `src/styles.css`
- Images : `public/images/`

## Notes
- Le formulaire utilise `mode: "no-cors"` : le navigateur ne lit pas la réponse de Google, il affiche donc "succès" si l'envoi part. Testez une commande réelle après le déploiement.
- Un champ invisible (honeypot) bloque une partie du spam.
- Limite Gmail : environ 100 emails/jour avec MailApp (compte gratuit), largement suffisant ici. Toutes les commandes restent dans le Sheet.
